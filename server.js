
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => res.send({ status: 'ok', msg: 'AkshayGPT Backend' }));

app.post('/api/chat', async (req, res) => {
  try {
    const { prompt, model='gpt-3.5-turbo', temperature=0.7 } = req.body;
    if(!prompt) return res.status(400).send({ error: 'prompt is required' });
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature,
        max_tokens: 1000
      })
    });
    const data = await resp.json();
    return res.send(data);
  } catch (err) {
    console.error(err);
    return res.status(500).send({ error: 'server error', details: err.message });
  }
});

app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
