import { useCallback, useEffect, useRef, useState } from "react";

/** useControllableState 参数 */
export interface UseControllableStateOptions<T> {
  /** 受控值；传入即为受控模式 */
  value?: T;
  /** 非受控模式下的初始值 */
  defaultValue: T;
  /** 值变化回调（受控/非受控都会触发） */
  onChange?: (value: T) => void;
}

/**
 * 同时支持受控与非受控的状态钩子。
 * 组件对外暴露 `value` + `onValueChange`，对内只调 setValue，不必写两套分支。
 * @param options 受控值、默认值与变化回调
 * @returns [当前值, 设置值]
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>) {
  const [internal, setInternal] = useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? (value as T) : internal;

  // 受控 → 非受控切换时，内部值要接住最后一次受控值，否则 UI 会弹回挂载时的 defaultValue
  const lastControlledRef = useRef<T | undefined>(undefined);
  const wasControlledRef = useRef(isControlled);
  if (isControlled) lastControlledRef.current = value;
  useEffect(() => {
    const wasControlled = wasControlledRef.current;
    wasControlledRef.current = isControlled;
    if (wasControlled && !isControlled && lastControlledRef.current !== undefined) {
      setInternal(lastControlledRef.current);
    }
  }, [isControlled]);

  // 回调放进 ref，避免调用方每次渲染传新函数导致 setValue 引用抖动
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChangeRef.current?.(next);
    },
    [isControlled],
  );

  return [current, setValue] as const;
}
