import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "./breadcrumb";
import { Label } from "../label";
import { Textarea } from "../textarea";

describe("Breadcrumb", () => {
  it("当前页带 aria-current", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">首页</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>文章</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );

    expect(screen.getByRole("navigation", { name: "面包屑" })).toBeInTheDocument();
    expect(screen.getByText("文章")).toHaveAttribute("aria-current", "page");
  });
});

describe("Label", () => {
  it("与控件通过 htmlFor 关联", () => {
    render(
      <>
        <Label htmlFor="field">邮箱</Label>
        <input id="field" />
      </>,
    );

    expect(screen.getByLabelText("邮箱")).toBeInTheDocument();
  });
});

describe("Textarea", () => {
  it("invalid 时标记 aria-invalid", () => {
    render(<Textarea aria-label="简介" invalid />);

    expect(screen.getByLabelText("简介")).toHaveAttribute("aria-invalid", "true");
  });
});
