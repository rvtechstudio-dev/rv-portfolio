const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};

  const validUser = process.env.ADMIN_USERNAME || 'admin';
  const validPass = process.env.ADMIN_PASSWORD || 'admin123';

  if (
    String(username || '').trim() === validUser &&
    String(password || '') === validPass
  ) {
    return res.status(200).json({
      success: true,
      message: 'Admin login successful',
      token: 'rv-admin-authenticated',
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid username or password.',
  });
});

module.exports = router;