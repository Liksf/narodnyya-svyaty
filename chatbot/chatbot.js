(function () {
  const defaults = {
    apiKey: window.OPENROUTER_KEY || localStorage.getItem('openrouter_key') || "",
    model: "openrouter/free",
    systemPrompt: "Ты — помощник по сайту парка, путеводитель. Отвечай коротко и по-русски.",
    temperature: 0.7,
    maxTokens: 500,
    historyLimit: 10,
    title: "Помощник",
    welcome: "Здравствуйте! Чем могу помочь?",
    placeholder: "Введите вопрос...",
    sendText: "Отправить",
    errorText: "Не удалось получить ответ. Попробуйте ещё раз.",
    themeColor: "#2563eb",
    position: "right",
    offset: 20,
    width: 340,
    height: 460
  };

   const config = Object.assign({}, defaults, window.ChatBotConfig);

  if (!config.apiKey) {
    console.warn("Чат-бот: не указан apiKey");
  }

    const root = document.createElement("div");
  root.innerHTML = `
    <!-- кнопка открытия чата -->
    <!-- окно чата: заголовок, область сообщений, форма -->
  `;
  document.body.appendChild(root);
    const root1 = document.createElement("div");
  root.innerHTML = `
    <button class="cb-button" aria-label="Открыть чат">💬</button>
    <div class="cb-window">
      <div class="cb-header"></div>
      <div class="cb-messages"></div>
      <form class="cb-form">
        <input class="cb-input" type="text">
        <button class="cb-send" type="submit"></button>
      </form>
    </div>
  `;
  document.body.appendChild(root);
    const button = root.querySelector(".cb-button");
  const windowEl = root.querySelector(".cb-window");
  const header = root.querySelector(".cb-header");
  const messagesEl = root.querySelector(".cb-messages");
  const form = root.querySelector(".cb-form");
  const input = root.querySelector(".cb-input");
  const sendBtn = root.querySelector(".cb-send");

  header.textContent = config.title;
  input.placeholder = config.placeholder;
  sendBtn.textContent = config.sendText;
    const style = document.createElement("style");
  style.textContent = `
    .cb-button { position: fixed; bottom: ${config.offset}px; ${config.position}: ${config.offset}px; width: 56px; height: 56px; border: none; border-radius: 50%; background: ${config.themeColor}; color: #fff; font-size: 24px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.25); z-index: 9999; }
    .cb-window { position: fixed; bottom: ${config.offset + 68}px; ${config.position}: ${config.offset}px; width: ${config.width}px; height: ${config.height}px; max-width: calc(100vw - ${config.offset * 2}px); max-height: calc(100vh - ${config.offset + 90}px); display: none; flex-direction: column; background: #fff; border-radius: 12px; box-shadow: 0 8px 30px rgba(0,0,0,.25); overflow: hidden; font-family: Arial, sans-serif; z-index: 9999; }
    .cb-window.open { display: flex; } 
        .cb-header { background: ${config.themeColor}; color: #fff; padding: 14px 16px; font-weight: bold; }
    .cb-messages { flex: 1; overflow-y: auto; padding: 12px; background: #f5f7fa; }
    .cb-msg { max-width: 80%; margin-bottom: 8px; padding: 8px 12px; border-radius: 12px; font-size: 14px; line-height: 1.4; white-space: pre-wrap; }
    .cb-msg.bot { background: #fff; color: #222; border: 1px solid #e0e4ea; }
    .cb-msg.user { background: ${config.themeColor}; color: #fff; margin-left: auto; }
    .cb-msg.error { background: #fdecea; color: #b3261e; }
    .cb-form { display: flex; gap: 8px; padding: 10px; border-top: 1px solid #e0e4ea; background: #fff; }
    .cb-input { flex: 1; padding: 8px 10px; border: 1px solid #ccd; border-radius: 8px; font-size: 14px; }
    .cb-send { padding: 8px 14px; border: none; border-radius: 8px; background: ${config.themeColor}; color: #fff; cursor: pointer; }
    .cb-send:disabled { opacity: .5; cursor: default; }
  `;
  document.head.appendChild(style);

    button.addEventListener("click", () => {
    windowEl.classList.toggle("open");
    if (windowEl.classList.contains("open")) input.focus();
  });

  function addMessage(text, type) {
    const el = document.createElement("div");
    el.className = "cb-msg " + type;
    el.textContent = text;
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return el;
  }

  addMessage(config.welcome, "bot");
    const history = [];

  async function askModel(question) {
    history.push({ role: "user", content: question });
    const recent = history.slice(-config.historyLimit);

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${config.apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: config.model,
        messages: [{ role: "system", content: config.systemPrompt }, ...recent],
        temperature: config.temperature,
        max_tokens: config.maxTokens
      })
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Ошибка ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const answer = data.choices[0].message.content;
    if (!answer) {
      throw new Error("Модель вернула пустой ответ");
    }
    history.push({ role: "assistant", content: answer });
    return answer;
  }
    form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;

    input.value = "";
    addMessage(question, "user");
    const waitEl = addMessage("Печатает...", "bot");
    sendBtn.disabled = true;

    try {
      waitEl.textContent = await askModel(question);
    } catch (err) {
      history.pop();
      console.error("Чат-бот:", err);
      waitEl.textContent = config.errorText;
      waitEl.classList.add("error");
    }

    sendBtn.disabled = false;
    messagesEl.scrollTop = messagesEl.scrollHeight;
    input.focus();
  });
})();