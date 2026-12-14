/**
 * @file 预览站语言上下文
 * @description 提供中 / 英双语的轻量上下文与持久化，覆盖预览站界面文案；演示内容与 API 说明保持中文。
 * @created 2026-12-15 00:20
 * @updated 2026-12-15 00:20
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/** 预览站支持的语言 */
export type Language = "zh" | "en";

const STORAGE_KEY = "starui-playground-lang";
const TITLES: Record<Language, string> = {
  zh: "StarUI · React 组件库预览",
  en: "StarUI · React Component Library Preview",
};

interface I18nValue {
  /** 当前语言 */
  lang: Language;
  /** 是否为英文 */
  isEn: boolean;
  /** 切换语言 */
  toggleLang: () => void;
  /** 按当前语言选择文案 */
  t: (zh: string, en: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

/** 读取上次选择的语言，默认中文 */
function readLang(): Language {
  if (typeof window === "undefined") return "zh";
  return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "zh";
}

/**
 * 语言上下文提供者
 * @param props 子节点
 * @returns 带语言状态的作用域
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(readLang);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = TITLES[lang];
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((current) => (current === "zh" ? "en" : "zh"));
  }, []);

  const t = useCallback((zh: string, en: string) => (lang === "en" ? en : zh), [lang]);

  const value = useMemo<I18nValue>(
    () => ({ lang, isEn: lang === "en", toggleLang, t }),
    [lang, toggleLang, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/**
 * 读取当前语言与切换函数
 * @returns 语言上下文
 */
export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n 必须在 LanguageProvider 内使用");
  return value;
}
