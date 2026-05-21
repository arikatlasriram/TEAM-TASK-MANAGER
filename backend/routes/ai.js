const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { GoogleGenAI } = require('@google/genai');

router.post('/chat', authMiddleware, async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ reply: 'Message is required.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      // Fallback if no API key is provided
      return res.json({ 
        reply: "Hello! I am Gemini AI. 🤖\n\nIt looks like my creator hasn't added a `GEMINI_API_KEY` to the `.env` file yet! Please add it to use the chat." 
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: `You are Gemini AI, integrated into a project management application called TaskFlow. You help users manage their projects and tasks. Be professional but friendly. The user asking is named ${req.user.name}.`
      }
    });

    res.json({ reply: response.text });

  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ reply: 'Sorry, I encountered an error while processing your request. Please try again later.' });
  }
});

module.exports = router;
