const express = require('express');
const cors = require('cors');
const path = require('path');

const chainsRoutes = require('./routes/chains');
const tradesRoutes = require('./routes/trades');
const portfolioRoutes = require('./routes/portfolio');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api', chainsRoutes);
app.use('/api', tradesRoutes);
app.use('/api', portfolioRoutes);

// Default route (dashboard)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Trading Bot Server running on http://localhost:${PORT}`);
  console.log(`📊 Dashboard available at http://localhost:${PORT}`);
});