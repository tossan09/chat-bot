const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// TESTE
app.get("/", (req, res) => {
  res.send("<h2>alalalala</h2>");
});

app.post("/chat", async (req, res) => {
  const userMesseger = req.body.message; 

  if (!userMesseger) {
    return res.status(400).json({ error: "O input do usuario está vazia" });
  }

  try {
    const apiKey = process.env.API_KEY_GEMINI;
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: userMesseger }] }],
      }),
    });

    const data = await response.json();
    console.log("Resposta da API Gemini:", JSON.stringify(data, null, 2));

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text; // para pegar só o text do json
    res.json({ reply: reply || "Sem resposta IA" });
  } catch (error) {
    console.error("Eroo so conversar com o Gemini:", error.message);
    res.status(500).json({ error: "Erro ao conectar com Gemini IA" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor no ar na porta ${PORT}`);
});
