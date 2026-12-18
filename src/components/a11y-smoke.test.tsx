import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import axe from "axe-core";
import type { ReactElement } from "react";
import { Alert } from "./alert";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "./breadcrumb";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { Input } from "./input";
import { Pagination } from "./pagination";
import { Progress } from "./progress";
import { Rate } from "./rate";
import { Switch } from "./switch";
import { Table } from "./table";
import { Tag } from "./tag";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

/**
 * jsdom 没有布局与 canvas，颜色对比与动画相关规则无法得到可信结果，
 * 这里只保留结构、名称、角色与 ARIA 关系的检查。
 * `label-content-name-mismatch` 需要读取 canvas 测量文本宽度，jsdom 会抛错，一并关掉。
 */
const AXE_OPTIONS: axe.RunOptions = {
  rules: {
    "color-contrast": { enabled: false },
    "color-contrast-enhanced": { enabled: false },
    "label-content-name-mismatch": { enabled: false },
    region: { enabled: false },
    "landmark-one-main": { enabled: false },
    "page-has-heading-one": { enabled: false },
    "html-has-lang": { enabled: false },
    "document-title": { enabled: false },
    "aria-hidden-focus": { enabled: false },
  },
};

async function violationsOf(element: ReactElement) {
  const { container } = render(element);
  const result = await axe.run(container, AXE_OPTIONS);
  return result.violations.map((violation) => ({
    id: violation.id,
    nodes: violation.nodes.map((node) => node.target.join(" ")),
  }));
}

describe("可访问性冒烟", () => {
  it("表单控件都有可访问名称与角色", async () => {
    expect(
      await violationsOf(
        <div>
          <label htmlFor="a11y-name">昵称</label>
          <Input id="a11y-name" />
          <Switch aria-label="通知" />
          <Checkbox aria-label="同意条款" />
          <Button>保存</Button>
          <Tag>草稿</Tag>
        </div>,
      ),
    ).toEqual([]);
  });

  it("标签页与分页的 ARIA 关系成立", async () => {
    expect(
      await violationsOf(
        <div>
          <Tabs defaultValue="one">
            <TabsList aria-label="视图">
              <TabsTrigger value="one">列表</TabsTrigger>
              <TabsTrigger value="two">卡片</TabsTrigger>
            </TabsList>
            <TabsContent value="one">列表内容</TabsContent>
            <TabsContent value="two">卡片内容</TabsContent>
          </Tabs>
          <Pagination total={120} pageSize={10} page={2} />
        </div>,
      ),
    ).toEqual([]);
  });

  it("表格、面包屑、提示条与进度语义完整", async () => {
    expect(
      await violationsOf(
        <div>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#home">首页</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbItem>
                <BreadcrumbPage>当前页</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Alert tone="info" title="提示" description="这是一条说明" />
          <Progress value={40} aria-label="上传进度" />
          <Rate aria-label="评分" defaultValue={3} />
          <Table
            columns={[
              { key: "name", title: "名称" },
              { key: "size", title: "大小", align: "right" },
            ]}
            dataSource={[
              { name: "a.txt", size: "12 KB" },
              { name: "b.txt", size: "24 KB" },
            ]}
            rowKey={(row) => row.name}
          />
        </div>,
      ),
    ).toEqual([]);
  });
});
