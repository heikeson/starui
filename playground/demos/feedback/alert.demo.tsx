import { useState } from "react";
import { Alert, Button } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 提示条：五种语气、操作区、可关闭与通栏公告。 */
export function AlertDemo() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <Alert
        tone="info"
        title={t("新版本已就绪", "New version ready")}
        description={t(
          "v0.5.0 增加了配色令牌与多层级排序，刷新页面即可完成更新。",
          "v0.5.0 adds color tokens and multi-level sorting; refresh the page to complete the update.",
        )}
        action={
          <>
            <Button size="sm" type="primary" htmlType="button">
              {t("立即刷新", "Refresh now")}
            </Button>
            <Button size="sm" type="text" htmlType="button">
              {t("稍后", "Later")}
            </Button>
          </>
        }
      />
      <Alert
        tone="success"
        title={t("部署完成", "Deployment complete")}
        description={t(
          "构建耗时 42s，比上次快 18%。",
          "Build took 42s, 18% faster than last time.",
        )}
      />
      <Alert
        tone="warning"
        title={t("配额接近上限", "Quota nearing limit")}
        description={t(
          "本月剩余 8%，建议清理未使用的附件。",
          "8% remaining this month; consider cleaning up unused attachments.",
        )}
        action={
          <Button size="sm" type="default" htmlType="button">
            {t("去清理", "Clean up")}
          </Button>
        }
      />
      <Alert
        tone="danger"
        title={t("同步失败", "Sync failed")}
        description={t(
          "无法连接到远端仓库，请检查网络或凭据后重试。",
          "Cannot reach the remote repository. Check your network or credentials and try again.",
        )}
      />
      <Alert
        tone="neutral"
        title={t("草稿已自动保存", "Draft auto-saved")}
        description={t("最近保存于 12:40。", "Last saved at 12:40.")}
      />

      <div className="mt-1 flex flex-wrap items-center gap-3 border-t border-[var(--star-border)] pt-4">
        {visible ? (
          <Alert
            className="min-w-0 flex-1"
            tone="info"
            title={t("可关闭的提示", "Dismissible alert")}
            description={t(
              "点右侧关闭按钮后，这里会换成一条恢复按钮。",
              "After clicking the close button on the right, a restore button will appear here.",
            )}
            closable
            onClose={() => setVisible(false)}
          />
        ) : (
          <Button size="sm" type="dashed" htmlType="button" onClick={() => setVisible(true)}>
            {t("重新显示提示", "Show alert again")}
          </Button>
        )}
      </div>

      <Alert
        banner
        tone="warning"
        title={t("站点将于今晚 23:00 维护", "Site maintenance tonight at 23:00")}
        description={t(
          "预计 10 分钟，期间评论与登录暂不可用。",
          "Estimated 10 minutes; comments and login will be unavailable during this time.",
        )}
      />
    </div>
  );
}
