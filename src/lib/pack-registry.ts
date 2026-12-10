/**
 * @file 包注册表工厂
 * @description 表面材质包（`ThemeProvider`）与代码样式包（`CodeBlock`）的注册表行为完全一致，
 * 只有「怎么校验一个包」和「怎么把一个包展开成 CSS」不同。这里把订阅、快照、增删替换、
 * 相等判断收敛成一份实现，具体语义由调用方配置，避免同一段逻辑维护两遍。
 * @created 2026-12-09 18:40
 * @updated 2026-12-09 18:40
 */

/** 注册表要求的最小包形状 */
export interface PackLike {
  /** 包 id；注册表按它去重 */
  id: string;
}

/** 注册表实例的公开行为 */
export interface PackRegistryApi<T extends PackLike> {
  /** 订阅变化；返回取消订阅函数 */
  subscribe: (listener: () => void) => () => void;
  /** 当前快照；数组引用只在变更时替换 */
  getSnapshot: () => T[];
  /** SSR 快照与客户端一致 */
  getServerSnapshot: () => T[];
  /** 注册或替换同 id 的包 */
  register: (pack: T) => void;
  /** 移除一个包；不存在时静默返回 */
  unregister: (id: string) => void;
  /** 用新列表整体替换；内容相同则不触发订阅 */
  replace: (packs: T[]) => void;
  /** 读取一个包 */
  get: (id: string) => T | undefined;
  /** 判断包是否存在 */
  has: (id: string) => boolean;
  /** 当前包列表 */
  list: () => T[];
  /** 拼接所有包 CSS，供 Provider 注入 */
  toCss: () => string;
}

/** 注册表工厂配置 */
export interface PackRegistryConfig<T extends PackLike> {
  /** 校验并规范化一个包；不合法时抛错 */
  define: (pack: T) => T;
  /** 单个包最终注入的 CSS */
  toCss: (pack: T) => string;
  /** 判断两份列表是否等价；省略时逐字段比较 */
  equal?: (a: T[], b: T[]) => boolean;
}

/**
 * 稳定的值序列化
 * 对象键排序后再输出，避免同一份内容因字面量顺序不同而被判为不相等。
 * @param value 任意可序列化的值
 * @returns 稳定序列化后的字符串
 */
function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.keys(value as Record<string, unknown>)
      .filter((key) => (value as Record<string, unknown>)[key] !== undefined)
      .sort((left, right) => (left < right ? -1 : left > right ? 1 : 0))
      .map(
        (key) =>
          `${JSON.stringify(key)}:${stableStringify((value as Record<string, unknown>)[key])}`,
      );
    return `{${entries.join(",")}}`;
  }
  return JSON.stringify(value) ?? "undefined";
}

/**
 * 取出参与比较的包内容
 * `builtin` 是构建期标记，运行时不参与渲染，比较时忽略，避免内置/自定义切换误判为变更。
 * @param pack 样式包
 * @returns 去掉 `builtin` 后的字段表
 */
function comparableContent(pack: PackLike): Record<string, unknown> {
  const content: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(pack)) {
    if (key === "builtin") continue;
    content[key] = value;
  }
  return content;
}

/**
 * 逐字段比较两份包列表
 * @param a 旧列表
 * @param b 新列表
 * @returns 内容完全一致时为 true
 */
export function packListEqual<T extends PackLike>(a: T[], b: T[]): boolean {
  if (a.length !== b.length) return false;
  return a.every(
    (pack, index) =>
      stableStringify(comparableContent(pack)) === stableStringify(comparableContent(b[index])),
  );
}

/**
 * 创建一个包注册表类
 * 返回的类可直接 `new PackRegistry(packs)`，也可以被具体的注册表继承，
 * 以保留各自的实例类型名与导出名。
 * 内部状态放在闭包 `WeakMap` 而不是私有字段：导出匿名类时私有成员无法生成声明文件
 * （TS4094），而 WeakMap 同样让外部拿不到内部数组。
 * @param config 校验、比较与 CSS 展开策略
 * @returns 可实例化的注册表类
 */
export function createPackRegistry<T extends PackLike>(config: PackRegistryConfig<T>) {
  const { define, toCss, equal = packListEqual } = config;

  interface RegistryState {
    items: T[];
    listeners: Set<() => void>;
  }

  const states = new WeakMap<PackRegistryApi<T>, RegistryState>();

  function stateOf(registry: PackRegistryApi<T>): RegistryState {
    const state = states.get(registry);
    if (!state) throw new Error("[starui] 包注册表尚未初始化");
    return state;
  }

  function emit(registry: PackRegistryApi<T>): void {
    for (const listener of stateOf(registry).listeners) listener();
  }

  return class PackRegistry implements PackRegistryApi<T> {
    constructor(initial: T[] = []) {
      states.set(this, { items: initial.map(define), listeners: new Set() });
    }

    /** 订阅变化；返回取消订阅函数 */
    subscribe = (listener: () => void): (() => void) => {
      const { listeners } = stateOf(this);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    };

    /** 当前快照；数组引用只在变更时替换 */
    getSnapshot = (): T[] => stateOf(this).items;

    /** SSR 快照与客户端一致 */
    getServerSnapshot = (): T[] => stateOf(this).items;

    /** 注册或替换同 id 的包 */
    register = (pack: T): void => {
      const state = stateOf(this);
      const next = define(pack);
      const index = state.items.findIndex((item) => item.id === next.id);
      state.items =
        index === -1
          ? [...state.items, next]
          : state.items.map((item, itemIndex) => (itemIndex === index ? next : item));
      emit(this);
    };

    /** 移除一个包；不存在时静默返回 */
    unregister = (id: string): void => {
      const state = stateOf(this);
      if (!state.items.some((pack) => pack.id === id)) return;
      state.items = state.items.filter((pack) => pack.id !== id);
      emit(this);
    };

    /** 用新列表整体替换；内容相同则不触发订阅 */
    replace = (packs: T[]): void => {
      const state = stateOf(this);
      if (
        packs.length === state.items.length &&
        packs.every((pack, index) => pack === state.items[index])
      ) {
        return;
      }
      const next = packs.map(define);
      if (equal(state.items, next)) return;
      state.items = next;
      emit(this);
    };

    /** 读取一个包 */
    get = (id: string): T | undefined => stateOf(this).items.find((pack) => pack.id === id);

    /** 判断包是否存在 */
    has = (id: string): boolean => stateOf(this).items.some((pack) => pack.id === id);

    /** 当前包列表 */
    list = (): T[] => stateOf(this).items;

    /** 拼接所有包 CSS，供 Provider 注入 */
    toCss = (): string => stateOf(this).items.map(toCss).join("\n");
  };
}

