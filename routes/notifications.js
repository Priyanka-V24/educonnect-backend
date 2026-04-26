const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

router.post('/send', async (req, res) => {
  const { token, title, body, data } = req.body;
  const message = {
    notification: { title, body },
    data: data || {},
    token: token
  };
  try {
    const response = await admin.messaging().send(message);
    res.json({ success: true, messageId: response });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/send-to-topic', async (req, res) => {
  const { topic, title, body } = req.body;
  const message = {
    notification: { title, body },
    topic: topic
  };
  try {
    const response = await admin.messaging().send(message);
    res.json({ success: true, messageId: response });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;