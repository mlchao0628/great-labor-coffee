/* n8n 聊天視窗：只在瀏覽器執行，由 scripts/build-chat.mjs 打包成 assets/chat.js */
import "@n8n/chat/style.css";
import { createChat } from "@n8n/chat";

/* 打包時由環境變數代入，網址不寫在原始碼裡 */
const webhookUrl = process.env.NEXT_PUBLIC_N8N_CHAT_URL;
const MOUNT_ID = "n8n-chat";

if (!webhookUrl) {
  console.warn("未設定 NEXT_PUBLIC_N8N_CHAT_URL，聊天視窗不會顯示。");
} else if (!document.getElementById(MOUNT_ID)) {
  /* 掛載點已存在就不再建立，確保只有一個聊天按鈕 */
  const mount = document.createElement("div");
  mount.id = MOUNT_ID;
  document.body.append(mount);

  createChat({
    webhookUrl,
    target: `#${MOUNT_ID}`,
    mode: "window",
    showWelcomeScreen: false,
    /* 只有工作流程的 Chat Trigger 開啟「Load Previous Session」才能改成 true */
    loadPreviousSession: false,
    defaultLanguage: "en",
    initialMessages: ["嗨，歡迎來到 Great Labor 咖啡館！想看菜單還是訂位？"],
    /* 套件目前只支援 en，所以繁體中文內容寫在 en 底下 */
    i18n: {
      en: {
        title: "Great Labor 咖啡館",
        subtitle: "菜單、營業時間與訂位問題，都可以問我。",
        footer: "",
        getStarted: "開始新對話",
        inputPlaceholder: "輸入你的問題…",
        closeButtonTooltip: "關閉聊天",
      },
    },
  });

  /* 套件的開關是 div，補上鍵盤操作與無障礙名稱 */
  const toggle = mount.querySelector(".chat-window-toggle");
  const chatWindow = mount.querySelector(".chat-window");
  if (toggle && chatWindow) {
    toggle.setAttribute("role", "button");
    toggle.tabIndex = 0;
    const sync = () => {
      const open = chatWindow.style.display !== "none";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "關閉聊天" : "開啟聊天");
    };
    sync();
    new MutationObserver(sync).observe(chatWindow, { attributes: true, attributeFilter: ["style"] });
    toggle.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      if (!e.repeat) toggle.click();
    });
  }
}
