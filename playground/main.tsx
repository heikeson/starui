import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BUILTIN_STYLE_PACKS,
  CodeStyleProvider,
  StylePackProvider,
} from "@heikeson/starui";
import { App } from "./app";
import "./styles.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error("playground 缺少 #root 挂载点");
}

createRoot(container).render(
  <StrictMode>
    <StylePackProvider packs={BUILTIN_STYLE_PACKS}>
      <CodeStyleProvider>
        <App />
      </CodeStyleProvider>
    </StylePackProvider>
  </StrictMode>,
);
