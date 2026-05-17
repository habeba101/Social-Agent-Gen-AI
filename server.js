const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 3001;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.post("/api/generate", async (req, res) => {
  const { topic, tone } = req.body;

  const webhookUrl = process.env.REACT_APP_N8N_WEBHOOK_URL;
  const email = process.env.REACT_APP_N8N_EMAIL;
  const password = process.env.REACT_APP_N8N_PASSWORD;

  if (!webhookUrl || !email || !password) {
    return res.status(500).json({
      error: "Missing server configuration. Check your .env file.",
    });
  }

  try {
    const credentials = Buffer.from(`${email}:${password}`).toString("base64");

    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${credentials}`,
      },
      body: JSON.stringify({ topic, tone }),
    });

    const data = await n8nResponse.json();

    if (!n8nResponse.ok) {
      return res.status(n8nResponse.status).json({
        error: `Webhook failed: ${JSON.stringify(data)}`,
      });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Proxy server running at http://localhost:${PORT}`);
});
