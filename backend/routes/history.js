const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

let ChatSession;
try { ChatSession = require('../models/ChatSession'); } catch { ChatSession = null; }

const isMongoAvailable = () => {
  try { const m = require('mongoose'); return m.connection.readyState === 1; } catch { return false; }
};

const isValidObjectId = (id) => id && /^[a-f\d]{24}$/i.test(id);

router.get('/', authMiddleware, async (req, res) => {
  try {
    if (!req.user || !isValidObjectId(req.user.id)) {
      return res.json({ sessions: [] });
    }
    if (isMongoAvailable() && ChatSession) {
      const sessions = await ChatSession.find({ userId: req.user.id })
        .sort({ updatedAt: -1 }).limit(20)
        .select('sessionId language createdAt updatedAt messages');
      const formatted = sessions.map(s => ({
        sessionId: s.sessionId, language: s.language,
        messageCount: s.messages.length,
        lastMessage: s.messages[s.messages.length - 1]?.content?.substring(0, 80) + '...',
        createdAt: s.createdAt, updatedAt: s.updatedAt
      }));
      return res.json({ sessions: formatted });
    }
    res.json({ sessions: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
