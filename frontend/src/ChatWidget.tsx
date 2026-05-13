import React, { useRef, useEffect } from "react";
import { X, Send, Bot } from "lucide-react";

interface Message {
  sender: "user" | "bot";
  text: string;
  loading?: boolean;
}

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  messages: Message[];
  query: string;
  setQuery: (query: string) => void;
  askBot: () => void;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({
  isOpen,
  onClose,
  onOpen,
  messages,
  query,
  setQuery,
  askBot,
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={onOpen}
          className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl z-50 transition"
        >
          <Bot size={28} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 w-[350px] h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50">

          {/* Header */}
          <div className="bg-green-500 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot size={22} />
              <h2 className="font-semibold text-lg">
                Plant AI Assistant
              </h2>
            </div>

            <button onClick={onClose}>
              <X size={24} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-100">

            {messages.length === 0 && (
              <div className="text-center text-gray-400 mt-10">
                Ask something about plants 🌱
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-4 flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[80%] ${
                    msg.sender === "user"
                      ? "bg-green-500 text-white"
                      : "bg-white text-black shadow"
                  }`}
                >
                  {msg.text}

                  {msg.loading && (
                    <span className="animate-pulse ml-2">
                      ...
                    </span>
                  )}
                </div>
              </div>
            ))}

            <div ref={bottomRef}></div>
          </div>

          {/* Input */}
          <div className="p-3 border-t flex gap-2 bg-white">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  askBot();
                }
              }}
              placeholder="Type your message..."
              className="flex-1 border border-green-400 rounded-lg px-3 py-2 outline-none"
            />

            <button
              onClick={askBot}
              className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;