const crypto = require('crypto');
const express = require('express');
const router = express.Router();

const { generateResponseWithContextAndProfile } = require('../data/aiEngine');
const authMiddleware = require('../middleware/auth');

const inMemorySessions = {};

let ChatSession;
try { ChatSession = require('../models/ChatSession'); } catch { ChatSession = null; }

const isMongoAvailable = () => {
  try { const m = require('mongoose'); return m.connection.readyState === 1; } catch { return false; }
};

// Get last N messages from session for context
function getRecentContext(messages, n = 6) {
  return messages.slice(-n).map(m => ({ role: m.role, content: m.content }));
}

// POST /api/chat
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { message, sessionId: existingSessionId, language } = req.body;
    if (!message || message.trim() === '') return res.status(400).json({ error: 'Message is required' });

    const sessionId = existingSessionId || crypto.randomUUID();

    // ── Fetch previous messages for context ──────────────────────────────────
    let previousMessages = [];
    if (isMongoAvailable() && ChatSession) {
      const session = await ChatSession.findOne({ sessionId });
      if (session) previousMessages = getRecentContext(session.messages);
    } else {
      if (inMemorySessions[sessionId]) previousMessages = getRecentContext(inMemorySessions[sessionId]);
    }

    // ── Generate response with context ───────────────────────────────────────
    const { response, language: detectedLang, category, intent } =
      generateResponseWithContextAndProfile(message.trim(), previousMessages);

    const userMsg      = { role: 'user',      content: message.trim(), language: detectedLang, timestamp: new Date() };
    const assistantMsg = { role: 'assistant', content: response,       language: detectedLang, category, timestamp: new Date() };

    // ── Save session ─────────────────────────────────────────────────────────
    if (isMongoAvailable() && ChatSession) {
      let session = await ChatSession.findOne({ sessionId });
      if (!session) {
        const isValidObjectId = req.user?.id && /^[a-f\d]{24}$/i.test(req.user.id);
        session = new ChatSession({ sessionId, userId: isValidObjectId ? req.user.id : undefined, language: detectedLang, messages: [] });
      }
      session.messages.push(userMsg, assistantMsg);
      if (session.messages.length > 100) session.messages = session.messages.slice(-100);
      await session.save();
    } else {
      if (!inMemorySessions[sessionId]) inMemorySessions[sessionId] = [];
      inMemorySessions[sessionId].push(userMsg, assistantMsg);
    }

    res.json({ sessionId, response, language: detectedLang, category, intent, timestamp: new Date() });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Failed to process message', message: err.message });
  }
});

// GET /api/chat/:sessionId
router.get('/:sessionId', authMiddleware, async (req, res) => {
  try {
    const { sessionId } = req.params;
    if (isMongoAvailable() && ChatSession) {
      const session = await ChatSession.findOne({ sessionId });
      if (!session) return res.json({ sessionId, messages: [] });
      return res.json({ sessionId, messages: session.messages, language: session.language });
    }
    res.json({ sessionId, messages: inMemorySessions[sessionId] || [] });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE /api/chat/:sessionId
router.delete('/:sessionId', authMiddleware, async (req, res) => {
  try {
    const { sessionId } = req.params;
    if (isMongoAvailable() && ChatSession) await ChatSession.findOneAndDelete({ sessionId });
    else delete inMemorySessions[sessionId];
    res.json({ message: 'Session cleared' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
