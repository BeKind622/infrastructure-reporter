const { chat } = require('../services/aiService');

exports.chatMessage = async (req, res) => {
  try {
    const { messages } = req.body;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    // Sanitize: keep last 10 messages, valid roles, truncate content
    const sanitized = messages.slice(-10).map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: String(m.content || '').slice(0, 2000)
    }));

    const reply = await chat(sanitized);
    res.json({ reply });
  } catch (err) {
    console.error('AI chat error:', err.message);
    res.status(500).json({ error: 'AI assistant is temporarily unavailable' });
  }
};
