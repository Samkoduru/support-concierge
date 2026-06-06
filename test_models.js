require('dotenv').config();
fetch("https://api.openai.com/v1/models", {
  headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }
}).then(r => r.json()).then(data => {
  const models = data.data.map(m => m.id).filter(id => id.includes('realtime'));
  console.log("Realtime models:", models);
});
