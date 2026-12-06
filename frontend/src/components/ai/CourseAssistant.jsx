import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { Send, Sparkles } from "lucide-react";
import { baseUrl, authHeaders } from "../../api";

const CourseAssistant = ({ courseId }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Ask me anything about this course. I answer from the lesson material and show where I found it.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (e) => {
    e.preventDefault();
    const question = input.trim();
    if (!question || busy) return;

    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch(`${baseUrl}/api/ai/courses/${courseId}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ question }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "The assistant is unavailable right now");

      setMessages((m) => [
        ...m,
        { role: "assistant", text: json.data.answer, sources: json.data.sources },
      ]);
    } catch (err) {
      toast.error(err.message);
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "Sorry, I couldn't answer that just now.", error: true },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="bg-gray-950 border border-gray-800 rounded-2xl p-6 md:p-8 space-y-5">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-green-500/15 text-green-400">
          <Sparkles size={20} />
        </div>
        <div>
          <h2 className="text-xl font-bold">Course assistant</h2>
          <p className="text-sm text-gray-400">Answers come from this course's lessons only.</p>
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto space-y-4 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                m.role === "user"
                  ? "bg-green-500 text-white"
                  : m.error
                  ? "bg-red-900/30 text-red-300"
                  : "bg-gray-900 text-gray-200 border border-gray-800"
              }`}
            >
              {m.text}

              {/* {m.sources?.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-700 space-y-2">
                  <p className="text-xs uppercase tracking-wide text-gray-500">Sources</p>
                  {m.sources.map((s) => (
                    <div key={s.n} className="text-xs text-gray-400">
                      <span className="text-green-400 font-semibold">[{s.n}]</span>{" "}
                      {s.lessonTitle} · {s.source === "pdf" ? "lesson PDF" : "topic"}
                    </div>
                  ))}
                </div>
              )} */}
            </div>
          </div>
        ))}

        {busy && <p className="text-sm text-gray-500">Thinking...</p>}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={send} className="flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          placeholder="Ask about a topic in this course..."
          className="flex-1 px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-green-500 outline-none"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="inline-flex items-center gap-2 px-5 rounded-lg bg-green-500 hover:bg-green-600 font-semibold disabled:opacity-50"
        >
          <Send size={16} /> Ask
        </button>
      </form>
    </section>
  );
};

export default CourseAssistant;