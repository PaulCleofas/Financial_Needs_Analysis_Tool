const functions = require('firebase-functions');
const express = require('express');
const cors = require('cors');
const { Anthropic } = require('@anthropic-ai/sdk');

const app = express();
app.use(cors({ origin: "https://suitability-rationale-de909.web.app" }));
app.use(express.json());

app.post('/', async (req, res) => {
  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      messages: [{ role: 'user', content: req.body.messages[0].content }],
    });
    res.json(response);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

exports.anthropicProxy = functions.runWith({ secrets: ["ANTHROPIC_API_KEY"] })
  .https.onRequest(app);