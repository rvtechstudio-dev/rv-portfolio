const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const contactRoutes = require('./routes/contactRoutes');

let adminRoutes;
try {
  adminRoutes = require('./routes/adminRoutes');
} catch (err) {
  console.warn('Optional routes/adminRoutes.js not found; using fallback /api/admin/login handler.');
}

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'https://rv-portfolio-zeta.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

// Middlewares
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger (helps verify requests hit backend)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'RV Tech Studio API is running' });
});

app.use('/api/contact', contactRoutes);

if (adminRoutes) {
  app.use('/api/admin', adminRoutes);
} else {
  app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body || {};
    const validUser = process.env.ADMIN_USERNAME || 'admin';
    const validPass = process.env.ADMIN_PASSWORD || 'admin123';

    if (String(username || '').trim() === validUser && String(password || '') === validPass) {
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
}

// 404 fallback
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// MongoDB Connection & Server Start
const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error('Missing MONGO_URI in backend/.env');
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB Connection Error:', err.message);
    process.exit(1);
  });