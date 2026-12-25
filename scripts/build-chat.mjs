/* 把 src/chat.js 打包成 assets/chat.js 與 assets/chat.css，並代入 NEXT_PUBLIC_N8N_CHAT_URL */
import { existsSync } from "node:fs";
import { build } from "esbuild";

/* 已存在的環境變數優先，不會被 .env.local 覆蓋 */
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const url = process.env.NEXT_PUBLIC_N8N_CHAT_URL ?? "";
if (!url) console.warn("未設定 NEXT_PUBLIC_N8N_CHAT_URL，聊天視窗不會顯示。");

await build({
  entryPoints: { chat: "src/chat.js" },
  outdir: "assets",
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2022",
  legalComments: "none",
  logLevel: "info",
  define: {
    "process.env.NEXT_PUBLIC_N8N_CHAT_URL": JSON.stringify(url),
    "process.env.NODE_ENV": '"production"',
    __VUE_OPTIONS_API__: "true",
    __VUE_PROD_DEVTOOLS__: "false",
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false",
  },
});
