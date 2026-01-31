import { useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! Ask me about medicines 😊" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  function renderBotMessage(text) {
    const lines = text.split("\n").filter(Boolean);

    return (
      <div className="space-y-2">
        {lines.map((line, i) => {
          // Bullet points
          if (line.trim().startsWith("*")) {
            return (
              <li
                key={i}
                className="ml-4 list-disc text-gray-700"
              >
                {line.replace("*", "").trim()}
              </li>
            );
          }

          // Section headings
          if (line.endsWith(":")) {
            return (
              <div
                key={i}
                className="font-semibold text-teal-700 mt-2"
              >
                {line}
              </div>
            );
          }

          // Normal text
          return (
            <p key={i} className="text-gray-700">
              {line}
            </p>
          );
        })}
      </div>
    );
  }

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8001/chat/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.text })
      });

      const data = await res.json();

      setMessages(prev => [
        ...prev,
        { role: "bot", text: data.reply }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        { role: "bot", text: "Server error. Please try again." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
     
<button
  onClick={() => setOpen(!open)}
  aria-label="Open chat"
  className="
    fixed bottom-6 right-6 z-50
    w-16 h-16
    rounded-full
    bg-teal-700
    shadow-xl
    flex items-center justify-center
    hover:scale-110
    transition-transform duration-300
    before:content-['']
    before:absolute
    before:-inset-2
    before:rounded-full
    before:bg-teal-700/30
    before:blur-lg
  "
>
  <img
    src="/chatbot1.png"
    alt="Chatbot"
    className="
      w-11 h-11
      object-cover
      scale-110
      drop-shadow-md
    "
  />
</button>




      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 h-[440px]
                        bg-white rounded-xl shadow-xl flex flex-col border">

          <div className="bg-teal-600 text-white px-4 py-2 rounded-t-xl font-semibold flex items-center justify-between">
            <span>Medicine Assistant</span>

            <button
              onClick={() => setOpen(false)}
              className="text-white hover:text-gray-200 text-lg leading-none"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg max-w-[85%] ${
                  m.role === "user"
                    ? "bg-teal-100 ml-auto"
                    : "bg-gray-100"
                }`}
              >
                {m.role === "bot"
                  ? renderBotMessage(m.text)
                  : m.text}
              </div>
            ))}

            {loading && (
              <div className="text-gray-400 text-xs">
                Typing...
              </div>
            )}
          </div>

          <div className="p-2 border-t flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Ask about a medicine..."
              className="flex-1 border rounded-lg px-3 py-1.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              onClick={sendMessage}
              className="bg-teal-600 hover:bg-teal-700
                         text-white px-3 rounded-lg text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
