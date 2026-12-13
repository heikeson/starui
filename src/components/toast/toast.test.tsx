import { describe, expect, it } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast, ToastProvider, useToast, type ToastOptions } from "./toast";

function App({ options }: { options: ToastOptions[] }) {
  const { toast } = useToast();
  return (
    <button type="button" onClick={() => options.forEach((item) => toast(item))}>发提示</button>
  );
}

function Root(props: { options: ToastOptions[]; closable?: boolean; max?: number }) {
  return (
    <ToastProvider closable={props.closable} max={props.max}>
      <App options={props.options} />
    </ToastProvider>
  );
}

describe("Toast", () => {
  it("命令式 toast() 由已挂载的 Provider 渲染", async () => {
    render(
      <ToastProvider>
        <span>内容</span>
      </ToastProvider>,
    );
    act(() => {
      toast({ title: "命令式提示" });
    });
    expect(await screen.findByText("命令式提示")).toBeInTheDocument();
  });

  it("调用 useToast 后渲染标题与描述", () => {
    render(<Root options={[{ title: "保存成功", description: "已写入磁盘" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "发提示" }));
    expect(screen.getByText("保存成功")).toBeVisible();
    expect(screen.getByText("已写入磁盘")).toBeVisible();
  });

  it("success / warning / error 输出 data-variant", () => {
    render(<Root options={[{ title: "成功", variant: "success" }, { title: "警告", variant: "warning" }, { title: "失败", variant: "error" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "发提示" }));
    const success = screen.getByText("成功").closest("[data-star-toast]");
    const warning = screen.getByText("警告").closest("[data-star-toast]");
    const error = screen.getByText("失败").closest("[data-star-toast]");
    expect(success).toHaveAttribute("data-variant", "success");
    expect(warning).toHaveAttribute("data-variant", "warning");
    expect(error).toHaveAttribute("data-variant", "error");
    expect(success?.querySelector("[data-star-toast-icon]")).not.toBeNull();
    expect(warning?.querySelector("[data-star-toast-icon]")).not.toBeNull();
    expect(error?.querySelector("[data-star-toast-icon]")).not.toBeNull();
  });

  it("closable 显示关闭按钮并可移除", async () => {
    render(<Root options={[{ title: "可关闭" }]} closable />);
    fireEvent.click(screen.getByRole("button", { name: "发提示" }));
    fireEvent.click(screen.getByRole("button", { name: "关闭提示" }));
    await waitFor(() => expect(screen.queryByText("可关闭")).toBeNull());
  });

  it("max 限制同时显示条数", () => {
    render(<Root options={[{ title: "第一条" }, { title: "第二条" }]} max={1} />);
    fireEvent.click(screen.getByRole("button", { name: "发提示" }));
    expect(screen.queryByText("第一条")).toBeNull();
    expect(screen.getByText("第二条")).toBeVisible();
  });

  it("duration 到期自动移除", async () => {
    render(<Root options={[{ title: "短提示", duration: 50 }]} />);
    fireEvent.click(screen.getByRole("button", { name: "发提示" }));
    expect(screen.getByText("短提示")).toBeVisible();
    await waitFor(() => expect(screen.queryByText("短提示")).toBeNull());
  });

  it("position=bottom-center 使用居中定位", () => {
    render(
      <ToastProvider position="bottom-center">
        <App options={[{ title: "居中" }]} />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "发提示" }));
    expect(screen.getByRole("region", { name: "通知" })).toHaveClass("left-1/2");
  });

  it("默认固定在右下角", () => {
    render(<Root options={[{ title: "右下角" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "发提示" }));

    const region = screen.getByRole("region", { name: "通知" });
    expect(region).toHaveAttribute("data-position", "bottom-right");
    expect(region).toHaveClass("right-4");
    expect(region.className).toContain("bottom-[calc(1rem+env(safe-area-inset-bottom))]");
  });

  it("animated=false 写入标记", () => {
    render(
      <ToastProvider animated={false}>
        <App options={[{ title: "静态" }]} />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "发提示" }));
    expect(screen.getByText("静态").closest("[data-star-toast]")).toHaveAttribute("data-animated", "false");
  });

  it("在 Provider 外调用 useToast 会抛错", () => {
    function Broken() {
      useToast();
      return null;
    }
    expect(() => render(<Broken />)).toThrow("useToast 必须在 <ToastProvider> 内部使用");
  });
});
