import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

// Load environment variables from the root .env file
dotenv.config({ path: path.join(__dirname, "../.env") });

const app = express();
const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  console.error("Missing OPENAI_API_KEY in .env");
  process.exit(1);
}

// Enable CORS and serve static files from the public folder
app.use(cors());
app.use(express.static(path.join(__dirname, "../public")));

app.get("/session", async (_req, res) => {
  try {
    const r = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        session: {
          type: "realtime",
          model: "gpt-realtime",
        }
      }),
    });

    if (!r.ok) {
      const msg = await r.text();
      return res.status(r.status).send(msg);
    }

    const json = await r.json();
    console.log("OpenAI API Response:", json);
    // The API returns the token directly in json.value or json.client_secret.value
    const token = json.client_secret?.value || json.value;
    res.json({ client_secret: token });
  } catch (e: any) {
    console.error("Session error:", e);
    res.status(500).send(e?.message ?? "session error");
  }
});

app.listen(PORT, () => {
  console.log(`Session server running at http://localhost:${PORT}`);
});
