const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoute = require('./routes/authRoute');
const { connectDBs } = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoute);

// Basic Health Check Route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', services: 'All backend microservices running correctly.' });
});

// Database Connection & Server Start
connectDBs().then(() => {
  app.listen(PORT, () => {
    console.log(`[🚀] Backend Express Service running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('[!] Failed to connect to databases', err);
});
