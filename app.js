const $ = (s) => document.querySelector(s);
const messages = $("#messages"), promptBox = $("#prompt");
const KEY = "thor-ai-chat-v1";
let history = [];
try { history = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch {}
function render() {
  messages.innerHTML = "";
  history.forEach(m => {
    const el = document.createElement("div");
    el.className = "bubble " + (m.role === "user" ? "user" : "assistant");
    el.textContent = m.content;
    messages.appendChild(el);
  });
  $("#intro").style.display = history.length ? "none" : "block";
  messages.scrollTop = messages.scrollHeight;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(history.slice(-100))); } catch {} }
function add(role, content) { history.push({role, content}); save(); render(); }
function send(text) {
  const value = (text || promptBox.value).trim();
  if (!value) return;
  promptBox.value = "";
  add("user", value);
  add("assistant", "Thor AI 的聊天界面已就绪，但真正的本地模型推理引擎还没有接入。当前不会把你的问题发送到服务器。下一步需要在本项目中集成适配 iPhone Safari 的本地模型运行时，并测试模型内存占用。");
}
$("#composer").addEventListener("submit", e => { e.preventDefault(); send(); });
document.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => send(b.dataset.prompt)));
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
