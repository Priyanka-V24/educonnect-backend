const express = require('express');
const router = express.Router();
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

router.post('/send-email', async (req, res) => {
  const { to, subject, text, html } = req.body;
  const msg = {
    to: to,
    from: 'noreply@youreduconnect.com',
    subject: subject,
    text: text,
    html: html || `<p>${text}</p>`
  };
  try {
    await sgMail.send(msg);
    res.json({ success: true, message: 'Email sent' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/leave-status', async (req, res) => {
  const { to, userName, status, fromDate, toDate } = req.body;
  const msg = {
    to: to,
    from: 'noreply@youreduconnect.com',
    subject: `Leave Application ${status}`,
    html: `
      <h2>EduConnect – Leave Application Update</h2>
      <p>Dear ${userName},</p>
      <p>Your leave from <strong>${fromDate}</strong> to
      <strong>${toDate}</strong> has been <strong>${status}</strong>.</p>
      <p>Regards,<br/>EduConnect Team</p>
    `
  };
  try {
    await sgMail.send(msg);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/send-admin-reply', async (req, res) => {
  const { to, adminName, replyMessage, studentName } = req.body;
  const msg = {
    to: to,
    from: 'noreply@youreduconnect.com',
    subject: 'Reply from Admin – EduConnect',
    html: `
      <h2>EduConnect – Admin Reply</h2>
      <p>Dear ${studentName},</p>
      <p>${adminName} replied: ${replyMessage}</p>
      <p>Regards,<br/>EduConnect Team</p>
    `
  };
  try {
    await sgMail.send(msg);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;