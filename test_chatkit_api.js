require('dotenv').config();
fetch("https://api.openai.com/v1/chatkit/sessions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
    "Content-Type": "application/json",
    "OpenAI-Beta": "chatkit_beta=v1"
  },
  body: JSON.stringify({
    workflow: { id: "wf_6a238c16b5308190812f8a358e0efeb507d8dcf1254e6b82" },
    user: "user_123"
  })
}).then(r => r.text()).then(console.log);
