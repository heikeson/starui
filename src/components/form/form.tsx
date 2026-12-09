"use client";

import {
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type FormHTMLAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

/** 表单布局 */
export type FormLayout = "horizontal" | "vertical" | "inline";
/** 标签对齐 */
export type FormLabelAlign = "left" | "right";
/** 字段状态 */
export type FormStatus = "default" | "success" | "warning" | "error";
/** 校验时机 */
export type ValidateTrigger = "onChange" | "onBlur" | "onSubmit";

/** 字段规则 */
export interface FormRule {
  required?: boolean;
  pattern?: RegExp;
  message?: string;
  validate?: (value: unknown, values: Record<string, unknown>) => string | undefined;
}

/** 表单值 */
export type FormValues = Record<string, unknown>;

/** useForm 返回值 */
export interface UseFormReturn<T extends FormValues = FormValues> {
  values: T;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean>;
  setFieldValue: (name: string, value: unknown) => void;
  setFieldTouched: (name: string, touched: boolean) => void;
  setFieldError: (name: string, error?: string) => void;
  registerField: (name: string, rule?: FormRule) => void;
  unregisterField: (name: string) => void;
  validate: (names?: string[]) => Promise<boolean>;
  reset: (nextValues?: Partial<T>) => void;
  submit: () => Promise<boolean>;
}

interface FieldConfig {
  rule?: FormRule;
}

interface FormStore {
  values: FormValues;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean>;
  setFieldValue: (name: string, value: unknown) => void;
  setFieldError: (name: string, error?: string) => void;
  setFieldTouched: (name: string, touched: boolean) => void;
  registerField: (name: string, rule?: FormRule) => void;
  unregisterField: (name: string) => void;
}

function runRule(value: unknown, rule: FormRule | undefined, values: FormValues) {
  if (!rule) return undefined;
  if (rule.required && (value === undefined || value === null || value === "")) {
    return rule.message ?? "此项为必填";
  }
  if (typeof value === "string" && rule.pattern && !rule.pattern.test(value)) {
    return rule.message ?? "格式不正确";
  }
  return rule.validate?.(value, values);
}

/**
 * 表单状态钩子
 * 只维护值、错误、触摸态与字段规则，不引入 schema 库。
 * @param initialValues 初始值
 * @returns 表单状态与操作方法
 */
export function useForm<T extends FormValues = FormValues>(
  initialValues: T = {} as T,
): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const fields = useRef(new Map<string, FieldConfig>());

  const setFieldValue = useCallback((name: string, value: unknown) => {
    setValues((current) => ({ ...current, [name]: value }));
  }, []);

  const setFieldTouched = useCallback((name: string, value: boolean) => {
    setTouched((current) => ({ ...current, [name]: value }));
  }, []);

  const setFieldError = useCallback((name: string, error?: string) => {
    setErrors((current) => ({ ...current, [name]: error }));
  }, []);

  const registerField = useCallback((name: string, rule?: FormRule) => {
    fields.current.set(name, { rule });
  }, []);

  const unregisterField = useCallback((name: string) => {
    fields.current.delete(name);
  }, []);

  const validate = useCallback(
    async (names?: string[]) => {
      const target = names ?? Array.from(fields.current.keys());
      const next: Record<string, string | undefined> = {};
      for (const name of target) {
        next[name] = runRule(values[name], fields.current.get(name)?.rule, values);
      }
      setErrors((current) => ({ ...current, ...next }));
      return Object.values(next).every((message) => !message);
    },
    [values],
  );

  const reset = useCallback(
    (nextValues?: Partial<T>) => {
      setValues({ ...initialValues, ...(nextValues ?? {}) });
      setErrors({});
      setTouched({});
    },
    [initialValues],
  );

  const submit = useCallback(async () => {
    const ok = await validate();
    if (!ok) return false;
    return true;
  }, [validate]);

  return useMemo(
    () => ({
      values,
      errors,
      touched,
      setFieldValue,
      setFieldTouched,
      setFieldError,
      registerField,
      unregisterField,
      validate,
      reset,
      submit,
    }),
    [
      values,
      errors,
      touched,
      setFieldValue,
      setFieldTouched,
      setFieldError,
      registerField,
      unregisterField,
      validate,
      reset,
      submit,
    ],
  );
}

interface FormContextValue {
  store: FormStore;
  layout: FormLayout;
  labelAlign: FormLabelAlign;
  labelWidth: number | "auto";
  status: FormStatus;
  requiredMark: boolean | "optional";
  validateTrigger: ValidateTrigger;
  onSubmit?: (values: FormValues) => void | Promise<void>;
}

const FormContext = createContext<FormContextValue | null>(null);

/** 表单属性 */
export interface FormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** 表单状态，用于统一提示 */
  form?: UseFormReturn;
  /** 布局，默认 vertical */
  layout?: FormLayout;
  /** 标签对齐，默认 right */
  labelAlign?: FormLabelAlign;
  /** 标签宽度 */
  labelWidth?: number | "auto";
  /** 整体状态 */
  status?: FormStatus;
  /** 必填标记：true 显示 *，optional 给非必填项显示「可选」 */
  requiredMark?: boolean | "optional";
  /** 校验时机，默认 onSubmit */
  validateTrigger?: ValidateTrigger;
  /** 校验通过后的提交回调 */
  onSubmit?: (values: FormValues) => void | Promise<void>;
}

/**
 * 表单
 * 提供布局、标签对齐、状态与校验上下文；不包 schema 库。
 * @param props 表单配置
 * @returns form 元素
 */
export function Form({
  form,
  layout = "vertical",
  labelAlign = "right",
  labelWidth = "auto",
  status = "default",
  requiredMark = true,
  validateTrigger = "onSubmit",
  onSubmit,
  className,
  children,
  ...props
}: FormProps) {
  const internal = useForm();
  const active = form ?? internal;

  const store = useMemo<FormStore>(
    () => ({
      values: active.values,
      errors: active.errors,
      touched: active.touched,
      setFieldValue: active.setFieldValue,
      setFieldError: active.setFieldError,
      setFieldTouched: active.setFieldTouched,
      registerField: active.registerField,
      unregisterField: active.unregisterField,
    }),
    [active],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = await active.validate();
    if (!ok) return;
    await onSubmit?.(active.values);
  }

  return (
    <FormContext.Provider
      value={{ store, layout, labelAlign, labelWidth, status, requiredMark, validateTrigger, onSubmit }}
    >
      <form
        noValidate
        data-star-form=""
        data-layout={layout}
        data-status={status}
        onSubmit={handleSubmit}
        className={cn(
          "flex w-full",
          layout === "vertical" && "flex-col gap-4",
          layout === "horizontal" && "flex-col gap-4",
          layout === "inline" && "flex-row flex-wrap items-end gap-3",
          className,
        )}
        {...props}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

/** 表单项属性 */
export interface FormItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 字段名 */
  name?: string;
  /** 标签 */
  label?: ReactNode;
  /** 必填 */
  required?: boolean;
  /** 字段状态；错误优先 */
  status?: FormStatus;
  /** 帮助文案 */
  help?: ReactNode;
  /** 额外说明 */
  extra?: ReactNode;
  /** 字段规则 */
  rule?: FormRule;
  /** 自定义校验 */
  validate?: (value: unknown, values: FormValues) => string | undefined;
  /** 控件，或接收字段 props 的渲染函数 */
  children?: ReactNode | ((field: FormFieldRenderProps) => ReactNode);
}

/** 字段渲染参数 */
export interface FormFieldRenderProps {
  /** 供 label.htmlFor 使用的字段 id */
  id: string;
  /** 当前字段值 */
  value: unknown;
  /** 当前错误文案 */
  error?: string;
  /** 是否校验失败 */
  invalid: boolean;
  /** 值变化回写 */
  onChange: (value: unknown) => void;
  /** 失焦触发校验 */
  onBlur: () => void;
}

/**
 * 表单项
 * 负责标签、控件、帮助/错误文案与 aria-describedby；受控字段通过 cloneElement 注入。
 * @param props 字段配置
 * @returns 表单项
 */
export function FormItem({
  name,
  label,
  required = false,
  status = "default",
  help,
  extra,
  rule,
  validate,
  children,
  className,
  ...props
}: FormItemProps) {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("FormItem 必须放在 <Form> 内部使用");
  const context = ctx;
  const id = useId();
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;
  const fieldName = name ?? id;
  const value = context.store.values[fieldName];
  const error = context.store.errors[fieldName];
  const fieldStatus: FormStatus = error ? "error" : status;
  const invalid = fieldStatus === "error";
  const mergedRule = useMemo<FormRule>(
    () => ({ ...rule, required: required || rule?.required, validate }),
    [rule, required, validate],
  );
  const { registerField, unregisterField } = context.store;

  useEffect(() => {
    registerField(fieldName, mergedRule);
    return () => {
      unregisterField(fieldName);
    };
  }, [registerField, unregisterField, fieldName, mergedRule]);

  function validateNow(nextValue: unknown) {
    const message = runRule(nextValue, mergedRule, context.store.values);
    context.store.setFieldError(fieldName, message);
  }

  function onChange(nextValue: unknown) {
    context.store.setFieldValue(fieldName, nextValue);
    if (context.validateTrigger === "onChange") validateNow(nextValue);
  }

  function onBlur() {
    context.store.setFieldTouched(fieldName, true);
    if (context.validateTrigger === "onBlur") validateNow(value);
  }

  const field: FormFieldRenderProps = {
    id,
    value,
    error,
    invalid,
    onChange,
    onBlur,
  };

  let control: ReactNode = children as ReactNode;
  if (typeof children === "function") {
    control = children(field);
  } else if (isValidElement(children)) {
    const element = children as ReactElement<Record<string, unknown>>;
    const own = element.props;
    const injected: Record<string, unknown> = {
      // id 与说明关系与「是不是表单字段」无关：label.htmlFor 永远指向它
      id: own.id ?? id,
      "aria-invalid": invalid || undefined,
      "aria-describedby": error ? errorId : help ? helpId : undefined,
    };
    // 只有带 name 的字段才接管值与校验；纯展示控件不应被写成受控
    if (name) {
      injected.value = value ?? "";
      injected.onChange = (event: unknown) => {
        const maybeEvent = event as { target?: { value?: unknown } };
        const next = maybeEvent.target ? maybeEvent.target.value : event;
        onChange(next);
        const handler = own.onChange as ((event: unknown) => void) | undefined;
        handler?.(event);
      };
      injected.onBlur = (event: unknown) => {
        onBlur();
        const handler = own.onBlur as ((event: unknown) => void) | undefined;
        handler?.(event);
      };
    }
    control = cloneElement(element, injected);
  }

  const labelWidthStyle =
    context.layout === "horizontal" && context.labelWidth !== "auto"
      ? { width: context.labelWidth }
      : undefined;

  return (
    <div
      data-star-form-item=""
      data-status={fieldStatus}
      data-required={required || undefined}
      className={cn(
        "flex flex-col gap-1.5",
        context.layout === "horizontal" && "sm:flex-row sm:items-start sm:gap-3",
        context.layout === "inline" && "min-w-40",
        className,
      )}
      {...props}
    >
      {label ? (
        <label
          htmlFor={id}
          style={labelWidthStyle}
          className={cn(
            "shrink-0 text-xs font-medium text-[var(--star-fg-2)]",
            context.layout === "horizontal" && "pt-2.5",
            context.labelAlign === "right" && context.layout !== "vertical" && "sm:text-right",
          )}
        >
          {label}
          {required && context.requiredMark !== false ? (
            <span aria-hidden="true" className="ml-1 text-[var(--star-danger)]">*</span>
          ) : context.requiredMark === "optional" ? (
            <span className="ml-1 text-[var(--star-fg-3)]">可选</span>
          ) : null}
        </label>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {control}
        {error ? (
          <p id={errorId} role="alert" className="text-xs text-[var(--star-danger)]">
            {error}
          </p>
        ) : help ? (
          <p id={helpId} className="text-xs text-[var(--star-fg-3)]">{help}</p>
        ) : null}
        {extra ? <div className="text-xs text-[var(--star-fg-3)]">{extra}</div> : null}
      </div>
    </div>
  );
}
