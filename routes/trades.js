const express = require('express');
const router = express.Router();
const { trades, portfolio } = require('../data/store');
const portfolioManager = require("../utils/portfolioManager");
const { updatePortfolio, recalculatePortfolio } = require('../utils/portfolioManager');

router.post('/trade', (req, res) => {
  try {
    const { fromChainType, fromChain, toChainType, toChain, action, fromToken, toToken, amount, reason } = req.body;
    if (!fromChain || !toChain || !action || !fromToken || !toToken || !amount) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const mockPrice = Math.random() * 1000 + 100;
    const executionPrice = action === 'buy' ? mockPrice : mockPrice * 0.99;
    const totalValue = amount * executionPrice;

    const trade = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      fromChainType, fromChain, toChainType, toChain, action, fromToken, toToken,
      amount: parseFloat(amount), executionPrice, totalValue, reason,
      status: 'completed',
      txHash: `0x${Math.random().toString(16).substring(2, 64)}`
    };

    trades.push(trade);
    updatePortfolio(trade);

    res.json({ success: true, trade });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/trades', (req, res) => res.json([...trades].reverse()));

router.delete('/trade/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = trades.findIndex(t => t.id === id);
  if (index !== -1) trades.splice(index, 1);
  recalculatePortfolio();
  res.json({ success: true });
});

router.delete('/trades/all', (req, res) => {
  trades.length = 0;
  portfolio.balances = {};
  portfolio.totalValue = 0;
  portfolio.pnl = 0;
  res.json({ success: true });
});

router.get('/stats', (req, res) => {
  const stats = {
    totalTrades: trades.length,
    totalBuys: trades.filter(t => t.action === 'buy').length,
    totalSells: trades.filter(t => t.action === 'sell').length,
    totalVolume: trades.reduce((sum, t) => sum + t.totalValue, 0),
    avgTradeSize: trades.length > 0 ? trades.reduce((sum, t) => sum + t.totalValue, 0) / trades.length : 0
  };
  res.json(stats);
});

module.exports = router;
