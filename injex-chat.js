
(function () {
  const endpoint = "/api/chat";

  function ensureStyles() {
    const css = `
    .injex-chat-toggle {
      position: fixed; right: 16px; bottom: 16px; z-index: 99999;
      padding: 10px 14px; border-radius: 999px; border: none;
      box-shadow: 0 6px 20px rgba(0,0,0,0.15); cursor: pointer;
      font-weight: 600;
    }
    .injex-chat-panel {
      position: fixed; right: 16px; bottom: 70px; width: 320px; height: 420px;
      background: #fff; border-radius: 14px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      display: none; flex-direction: column; overflow: hidden; z-index: 99998;
    }
    .injex-chat-header { padding: 10px 12px; font-weight: 700; border-bottom: 1px solid #eee; }
    .injex-chat-window { flex: 1; padding: 10px; overflow-y: auto; background: #fafafa; }
    .injex-chat-inputbar { display: flex; gap: 8px; padding: 10px; border-top: 1px solid #eee; background: #fff; }
    .injex-chat-inputbar textarea {
      flex: 1; resize: none; height: 40px; padding: 8px; border: 1px solid #ddd; border-radius: 8px;
    }
    .injex-chat-inputbar button {
      padding: 8px 12px; border-radius: 8px; border: none; font-weight: 600; cursor: pointer;
    }
    .injex-bubble { margin: 8px 0; padding: 8px 10px; border-radius: 10px; max-width: 90%; white-space: pre-wrap; }
    .injex-bubble.user { background: #DCF2FF; align-self: flex-end; }
    .injex-bubble.ai { background: #EEE; align-self: flex-start; }
    `;
    const el = document.createElement("style");
    el.textContent = css;
    document.head.appendChild(el);
  }

  function addBubble(container, who, text) {
    const div = document.createElement("div");
    div.className = `injex-bubble ${who}`;
    div.textContent = text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  }

  async function callAPI(messages) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages })
    });
    return res.json();
  }

  function wireExistingIfAny() {
    // Try to hook UI if the page already has a chat module
    const chatWindow = document.querySelector("#chatWindow, .chatWindow, [data-chat-window]");
    const chatInput  = document.querySelector("#chatInput, .chatInput, [data-chat-input]");
    const sendBtn    = document.querySelector("#sendBtn, .sendBtn, [data-send-btn]");
    if (chatWindow && chatInput && sendBtn) {
      const send = async () => {
        const msg = (chatInput.value || "").trim();
        if (!msg) return;
        addBubble(chatWindow, "user", msg);
        chatInput.value = "";
        try {
          const data = await callAPI([{ role: "user", content: msg }]);
          addBubble(chatWindow, "ai", data.reply || "No reply");
        } catch (e) {
          addBubble(chatWindow, "ai", "Error: " + e.message);
        }
      };
      sendBtn.addEventListener("click", send);
      if (chatInput.tagName === "TEXTAREA" || chatInput.tagName === "INPUT") {
        chatInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
        });
      }
      return true;
    }
    return false;
  }

  function buildFloatingWidget() {
    ensureStyles();

    const panel = document.createElement("div");
    panel.className = "injex-chat-panel";
    panel.innerHTML = `
      <div class="injex-chat-header">InjexSmart Assistant</div>
      <div class="injex-chat-window" id="injexChatWindow"></div>
      <div class="injex-chat-inputbar">
        <textarea id="injexChatInput" placeholder="Ask anything..."></textarea>
        <button id="injexSendBtn">Send</button>
      </div>
    `;

    const toggle = document.createElement("button");
    toggle.className = "injex-chat-toggle";
    toggle.textContent = "Ask InjexSmart";

    document.body.appendChild(panel);
    document.body.appendChild(toggle);

    const chatWindow = panel.querySelector("#injexChatWindow");
    const chatInput  = panel.querySelector("#injexChatInput");
    const sendBtn    = panel.querySelector("#injexSendBtn");

    toggle.addEventListener("click", () => {
      panel.style.display = panel.style.display === "flex" ? "none" : "flex";
      panel.style.flexDirection = "column";
      chatInput.focus();
    });

    const send = async () => {
      const msg = (chatInput.value || "").trim();
      if (!msg) return;
      addBubble(chatWindow, "user", msg);
      chatInput.value = "";
      try {
        const data = await callAPI([{ role: "user", content: msg }]);
        addBubble(chatWindow, "ai", data.reply || "No reply");
      } catch (e) {
        addBubble(chatWindow, "ai", "Error: " + e.message);
      }
    };
    sendBtn.addEventListener("click", send);
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!wireExistingIfAny()) {
      buildFloatingWidget();
    }
  });
})();
