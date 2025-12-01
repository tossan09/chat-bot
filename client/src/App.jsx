import { useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };

    setMessage((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:4000/chat", {
        message: input,
      });
      console.log("resposta da IA:", response);

      const botMessage = { sender: "bot", text: response.data.reply };
      setMessage((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Erro na requisição:", error);
      setMessage((prev) => [
        ...prev,
        { sender: "bot", text: "Erro ao se conectar com a IA" },
      ]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage;
  };

  return (
    <>
      <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          💬 Chat com IA
        </h1>

        <div className="space-y-3 mb-6">
          {message.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-md ${
                msg.sender === "user"
                  ? "bg-blue-100 text-right"
                  : "bg-gray-100 text-left"
              }`}
            >
              <p className="text-sm text-gray-700">
                <span className="font-semibold">
                  {msg.sender === "user" ? "Você" : "I.A"}:
                </span>{" "}
                {msg.text}
              </p>
            </div>
          ))}

          {loading && (
            <div className="text-sm text-gray-500 italic">Digitando...</div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Digite algo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Enviar
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
