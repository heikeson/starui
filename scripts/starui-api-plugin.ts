import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import * as ts from "typescript";
import type { Plugin } from "vite";
import { readPublicComponentNames } from "./library-manifest.mjs";

/** 单个 props 字段 */
export interface ApiField {
  name: string;
  type: string;
  required: boolean;
  description?: string;
  /** 组件目录 `api.i18n.json` 提供的英文说明 */
  descriptionEn?: string;
  defaultValue?: string;
}

/** 一个导出的 *Props 类型 */
export interface ApiSection {
  name: string;
  fields: ApiField[];
  inherits: string[];
}

/** 一个组件目录的全部可编程 API */
export interface ComponentApi {
  directory: string;
  sections: ApiSection[];
  nativeProps: boolean;
}

/** `virtual:star-api` 的返回值 */
export type ApiManifest = Record<string, ComponentApi>;

const VIRTUAL_ID = "virtual:star-api";
const RESOLVED_ID = `\0${VIRTUAL_ID}`;
const EXPORTS_VIRTUAL_ID = "virtual:star-exports";
const EXPORTS_RESOLVED_ID = `\0${EXPORTS_VIRTUAL_ID}`;
const API_ENDPOINT = "/__starui/api";
const COMPONENTS_DIR = resolve(process.cwd(), "src/components");

const compact = (value: string) => value.replace(/\s+/g, " ").trim();

function readDoc(node: ts.Node, sourceFile: ts.SourceFile): string | undefined {
  const text = node.getFullText(sourceFile);
  const matched = /\/\*\*([\s\S]*?)\*\//.exec(text);
  if (!matched) return undefined;
  const description = matched[1]
    .split("\n")
    .map((line) => line.replace(/^\s*\*\s?/, "").trim())
    .filter((line) => line && !line.startsWith("@"))
    .join(" ");
  return description || undefined;
}

function collectTypeFields(
  typeNode: ts.TypeNode | undefined,
  sourceFile: ts.SourceFile,
): { fields: ApiField[]; inherits: string[] } {
  if (!typeNode) return { fields: [], inherits: [] };

  if (ts.isTypeLiteralNode(typeNode)) {
    return {
      fields: typeNode.members
        .filter(ts.isPropertySignature)
        .map((field) => ({
          name: field.name.getText(sourceFile),
          type: compact(field.type?.getText(sourceFile) ?? "unknown"),
          required: !field.questionToken,
          description: readDoc(field, sourceFile),
        })),
      inherits: [],
    };
  }

  if (ts.isIntersectionTypeNode(typeNode)) {
    return typeNode.types.reduce(
      (result, type) => {
        const nested = collectTypeFields(type, sourceFile);
        result.fields.push(...nested.fields);
        result.inherits.push(...nested.inherits);
        return result;
      },
      { fields: [] as ApiField[], inherits: [] as string[] },
    );
  }

  return { fields: [], inherits: [compact(typeNode.getText(sourceFile))] };
}

function collectDefaults(sourceFile: ts.SourceFile): Map<string, Map<string, string>> {
  const result = new Map<string, Map<string, string>>();

  function record(node: ts.SignatureDeclaration, componentName: string) {
    if (!node.parameters[0]) return;
    const parameter = node.parameters[0];
    if (!ts.isObjectBindingPattern(parameter.name)) return;

    const defaults = new Map<string, string>();
    for (const element of parameter.name.elements) {
      if (!ts.isBindingElement(element) || !element.initializer) continue;
      const key = element.propertyName ?? element.name;
      defaults.set(key.getText(sourceFile), compact(element.initializer.getText(sourceFile)));
    }
    if (defaults.size) result.set(componentName, defaults);
  }

  function visit(node: ts.Node) {
    if (
      (ts.isFunctionDeclaration(node) || ts.isFunctionExpression(node)) &&
      node.name
    ) {
      record(node, node.name.text);
    } else if (
      ts.isArrowFunction(node) &&
      ts.isVariableDeclaration(node.parent) &&
      ts.isIdentifier(node.parent.name)
    ) {
      record(node, node.parent.name.text);
    }
    ts.forEachChild(node, visit);
  }

  visit(sourceFile);

  return result;
}

function collectHasRest(sourceFile: ts.SourceFile): boolean {
  let found = false;
  function visit(node: ts.Node) {
    if (found) return;
    if (
      ts.isObjectBindingPattern(node) &&
      node.elements.some((element) => ts.isBindingElement(element) && element.dotDotDotToken)
    ) {
      found = true;
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);
  return found;
}

function isNativeBase(value: string): boolean {
  return /HTMLAttributes|ButtonHTMLAttributes|InputHTMLAttributes|TextareaHTMLAttributes|AnchorHTMLAttributes|LabelHTMLAttributes|SVGProps|FormHTMLAttributes/.test(
    value,
  );
}

function extractComponent(directory: string, fileName: string): ComponentApi | undefined {
  const filePath = join(COMPONENTS_DIR, directory, fileName);
  let text: string;
  try {
    text = readFileSync(filePath, "utf8");
  } catch {
    return undefined;
  }

  const sourceFile = ts.createSourceFile(
    filePath,
    text,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const defaults = collectDefaults(sourceFile);
  const sections: ApiSection[] = [];

  function addSection(name: string, fields: ApiField[], inherits: string[]) {
    if (!fields.length) return;
    sections.push({ name, fields, inherits });
  }

  for (const statement of sourceFile.statements) {
    const exported =
      ts.canHaveModifiers(statement) &&
      ts
        .getModifiers(statement)
        ?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);
    if (!exported) continue;

    if (ts.isInterfaceDeclaration(statement) && statement.name.text.endsWith("Props")) {
      const inherits = (statement.heritageClauses ?? []).flatMap((clause) =>
        clause.types.map((type) => compact(type.getText(sourceFile))),
      );
      const fields = statement.members
        .filter(ts.isPropertySignature)
        .map((field) => ({
          name: field.name.getText(sourceFile),
          type: compact(field.type?.getText(sourceFile) ?? "unknown"),
          required: !field.questionToken,
          description: readDoc(field, sourceFile),
        }));
      addSection(statement.name.text, fields, inherits);
      continue;
    }

    if (
      ts.isTypeAliasDeclaration(statement) &&
      statement.name.text.endsWith("Props")
    ) {
      const extracted = collectTypeFields(statement.type, sourceFile);
      addSection(statement.name.text, extracted.fields, extracted.inherits);
    }
  }

  if (!sections.length) return undefined;

  for (const section of sections) {
    const componentDefaults = defaults.get(section.name.replace(/Props$/, ""));
    if (!componentDefaults) continue;
    for (const field of section.fields) {
      const value = componentDefaults.get(field.name);
      if (value !== undefined) field.defaultValue = value;
    }
  }

  return {
    directory,
    sections,
    nativeProps:
      collectHasRest(sourceFile) ||
      sections.some((section) => section.inherits.some(isNativeBase)),
  };
}

/**
 * 读取组件目录下可选的 `api.i18n.json` 英文语言包。
 * 文件按语言分组，英文位于 `en` 下，再按 `Section -> 字段名 -> 说明` 组织。
 * @param directory 组件目录 id
 * @returns 英文说明映射；文件不存在时返回 undefined
 */
function readEnglishDescriptionPack(
  directory: string,
): Record<string, Record<string, string>> | undefined {
  const filePath = join(COMPONENTS_DIR, directory, "api.i18n.json");
  let text: string;
  try {
    text = readFileSync(filePath, "utf8");
  } catch {
    return undefined;
  }
  const parsed = JSON.parse(text) as {
    en?: Record<string, Record<string, string>>;
  };
  return parsed.en;
}

/** 读取全部组件目录并生成 API 清单；也供测试校验覆盖率。 */
export function buildApiManifest(): ApiManifest {
  const manifest: ApiManifest = {};
  const entries = readPublicComponentNames()
    .sort((a, b) => a.localeCompare(b))
    .map((name) => ({ name }));

  for (const entry of entries) {
    const directoryPath = join(COMPONENTS_DIR, entry.name);
    const files = readdirSync(directoryPath, { withFileTypes: true })
      .filter(
        (file) =>
          file.isFile() &&
          file.name.endsWith(".tsx") &&
          !file.name.endsWith(".test.tsx"),
      )
      .map((file) => file.name)
      .sort((a, b) => {
        const primary = `${entry.name}.tsx`;
        if (a === primary) return -1;
        if (b === primary) return 1;
        return a.localeCompare(b);
      });

    const merged: ComponentApi = {
      directory: entry.name,
      sections: [],
      nativeProps: false,
    };

    for (const fileName of files) {
      const api = extractComponent(entry.name, fileName);
      if (!api) continue;
      merged.sections.push(...api.sections);
      merged.nativeProps = merged.nativeProps || api.nativeProps;
    }

    const englishPack = readEnglishDescriptionPack(entry.name);
    if (englishPack) {
      for (const section of merged.sections) {
        for (const field of section.fields) {
          const descriptionEn = englishPack[section.name]?.[field.name];
          if (typeof descriptionEn === "string") field.descriptionEn = descriptionEn;
        }
      }
    }

    if (merged.sections.length) manifest[entry.name] = merged;
  }

  return manifest;
}

/**
 * 读取每个组件目录 `index.ts` 的运行时导出名。
 * 预览站用它生成准确的 `import { X } from "@heikeson/starui/<dir>"`，
 * 避免按目录名猜组件名（例如 `image` 目录还导出 `ImageLightbox`）。
 * @returns 目录名到导出名的映射
 */
export function buildExportManifest(): Record<string, string[]> {
  const manifest: Record<string, string[]> = {};
  const entries = readPublicComponentNames()
    .sort((a, b) => a.localeCompare(b))
    .map((name) => ({ name }));

  for (const entry of entries) {
    let text: string;
    try {
      text = readFileSync(join(COMPONENTS_DIR, entry.name, "index.ts"), "utf8");
    } catch {
      continue;
    }
    const names = new Set<string>();
    for (const matched of text.matchAll(/export\s*\{([^}]*)\}/g)) {
      for (const raw of matched[1].split(",")) {
        const value = raw.trim();
        if (!value || value.startsWith("type ") || value.includes(" as ")) continue;
        if (/^[A-Za-z_$][\w$]*$/.test(value)) names.add(value);
      }
    }
    if (names.size) manifest[entry.name] = [...names];
  }

  return manifest;
}

interface ManifestSnapshot {
  api: ApiManifest;
  apiJson: string;
  exports: Record<string, string[]>;
  exportsJson: string;
}

function buildManifestSnapshot(): ManifestSnapshot {
  const api = buildApiManifest();
  const exports = buildExportManifest();
  return {
    api,
    apiJson: JSON.stringify(api),
    exports,
    exportsJson: JSON.stringify(exports),
  };
}

const WATCH_EVENTS = new Set(["add", "addDir", "change", "unlink", "unlinkDir"]);

/**
 * 开发预览用：把组件 TSX 中的 *Props 定义转成可展示的 API 数据。
 *
 * 虚拟模块在 dev 下会被 Vite 缓存，新增组件或补完 Props 后不一定失效，
 * 因此额外提供 `GET /__starui/api` 读取实时清单，并在清单变化时通知页面刷新。
 */
export function staruiApiPlugin(): Plugin {
  let snapshot: ManifestSnapshot | undefined;
  let refreshTimer: ReturnType<typeof setTimeout> | undefined;

  function currentSnapshot(): ManifestSnapshot {
    snapshot ??= buildManifestSnapshot();
    return snapshot;
  }

  return {
    name: "starui-api",
    enforce: "pre",
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
      if (id === EXPORTS_VIRTUAL_ID) return EXPORTS_RESOLVED_ID;
      return undefined;
    },
    load(id) {
      if (id === RESOLVED_ID) {
        return `const apis = ${currentSnapshot().apiJson};\nexport default apis;\n`;
      }
      if (id === EXPORTS_RESOLVED_ID) {
        return `const exports = ${currentSnapshot().exportsJson};\nexport default exports;\n`;
      }
      return undefined;
    },
    configureServer(server) {
      // Build the initial snapshot once; virtual modules and endpoint requests share it.
      const initial = currentSnapshot();
      server.watcher.add(COMPONENTS_DIR);

      server.middlewares.use(API_ENDPOINT, (request, response, next) => {
        if (request.method !== "GET" && request.method !== "HEAD") {
          next();
          return;
        }
        const url = new URL(request.url ?? "/", "http://localhost");
        const id = url.searchParams.get("id");
        const manifest = currentSnapshot().api;
        const payload = id ? { id, api: manifest[id] ?? null } : { manifest };
        response.setHeader("Content-Type", "application/json; charset=utf-8");
        response.setHeader("Cache-Control", "no-store");
        response.end(request.method === "HEAD" ? undefined : JSON.stringify(payload));
      });

      server.watcher.on("all", (event, file) => {
        if (!WATCH_EVENTS.has(event)) return;
        if (!file.startsWith(COMPONENTS_DIR)) return;
        if (refreshTimer) clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => {
          refreshTimer = undefined;
          const previous = snapshot ?? initial;
          snapshot = undefined;
          const next = currentSnapshot();
          const apiChanged = next.apiJson !== previous.apiJson;
          const exportsChanged = next.exportsJson !== previous.exportsJson;
          if (!apiChanged && !exportsChanged) return;

          if (apiChanged) {
            const module = server.moduleGraph.getModuleById(RESOLVED_ID);
            if (module) server.moduleGraph.invalidateModule(module);
          }
          if (exportsChanged) {
            const exportsModule = server.moduleGraph.getModuleById(EXPORTS_RESOLVED_ID);
            if (exportsModule) server.moduleGraph.invalidateModule(exportsModule);
          }
          if (apiChanged) {
            server.ws.send({
              type: "custom",
              event: "starui:api-updated",
              data: { updatedAt: Date.now() },
            });
          }
        }, 40);
      });

      return () => {
        if (refreshTimer) clearTimeout(refreshTimer);
      };
    },
  };
}
