import { useState } from "react";
import { Alert, Button } from "@heikeson/starui";

/** 提示条：五种语气、操作区、可关闭与通栏公告。 */
export function AlertDemo() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <Alert
        tone="info"
        title="新版本已就绪"
        description="v0.5.0 增加了配色令牌与多层级排序，刷新页面即可完成更新。"
        action={
          <>
            <Button size="sm" type="primary" htmlType="button">
              立即刷新
            </Button>
            <Button size="sm" type="text" htmlType="button">
              稍后
            </Button>
          </>
        }
      />
      <Alert
        tone="success"
        title="部署完成"
        description="构建耗时 42s，比上次快 18%。"
      />
      <Alert
        tone="warning"
        title="配额接近上限"
        description="本月剩余 8%，建议清理未使用的附件。"
        action={
          <Button size="sm" type="default" htmlType="button">
            去清理
          </Button>
        }
      />
      <Alert
        tone="danger"
        title="同步失败"
        description="无法连接到远端仓库，请检查网络或凭据后重试。"
      />
      <Alert tone="neutral" title="草稿已自动保存" description="最近保存于 12:40。" />

      <div className="mt-1 flex flex-wrap items-center gap-3 border-t border-[var(--star-border)] pt-4">
        {visible ? (
          <Alert
            className="min-w-0 flex-1"
            tone="info"
            title="可关闭的提示"
            description="点右侧关闭按钮后，这里会换成一条恢复按钮。"
            closable
            onClose={() => setVisible(false)}
          />
        ) : (
          <Button size="sm" type="dashed" htmlType="button" onClick={() => setVisible(true)}>
            重新显示提示
          </Button>
        )}
      </div>

      <Alert
        banner
        tone="warning"
        title="站点将于今晚 23:00 维护"
        description="预计 10 分钟，期间评论与登录暂不可用。"
      />
    </div>
  );
}
