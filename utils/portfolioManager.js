// utils/portfolioManager.js
// --------------------------------------------------
// Simple portfolio tracker for local simulation
// --------------------------------------------------

const store = require("../data/store");

function updatePortfolio(trade) {
  const { symbol, amount, price, side } = trade;

  if (!store.portfolio[symbol]) {
    store.portfolio[symbol] = { amount: 0, totalValue: 0 };
  }

  if (side === "buy") {
    store.portfolio[symbol].amount += amount;
  } else if (side === "sell") {
    store.portfolio[symbol].amount -= amount;
    if (store.portfolio[symbol].amount < 0) store.portfolio[symbol].amount = 0;
  }

  store.portfolio[symbol].totalValue = store.portfolio[symbol].amount * price;
}

function getPortfolio() {
  return store.portfolio;
}

function getTotalBalanceUSD() {
  const portfolio = getPortfolio();
  return Object.values(portfolio).reduce((sum, p) => sum + p.totalValue, 0);
}

module.exports = { updatePortfolio, getPortfolio, getTotalBalanceUSD };
