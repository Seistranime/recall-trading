const express = require('express');
const router = express.Router();

const CHAINS = {
  svm: ['solana', 'solana-devnet', 'solana-testnet'],
  evm: [
    'ethereum', 'base', 'bnb', 'arbitrum', 'polygon', 'avalanche',
    'optimism', 'fantom', 'cronos', 'gnosis', 'moonbeam', 'celo',
    'aurora', 'harmony', 'boba', 'metis', 'moonriver'
  ],
  other: ['bitcoin', 'litecoin', 'dogecoin', 'cardano', 'polkadot']
};

const TOKENS = {
  ethereum: ['ETH', 'USDT', 'USDC', 'DAI', 'WETH', 'WBTC', 'LINK', 'UNI', 'AAVE'],
  solana: ['SOL', 'USDC', 'USDT', 'RAY', 'SRM', 'ORCA', 'MNGO', 'STEP'],
  base: ['ETH', 'USDC', 'DAI', 'WETH'],
  bnb: ['BNB', 'BUSD', 'USDT', 'CAKE', 'WBNB'],
  bitcoin: ['BTC', 'WBTC'],
  arbitrum: ['ETH', 'USDC', 'USDT', 'ARB', 'GMX'],
  polygon: ['MATIC', 'USDC', 'USDT', 'WETH', 'QUICK'],
  avalanche: ['AVAX', 'USDC', 'USDT', 'JOE', 'PNG'],
  optimism: ['ETH', 'USDC', 'USDT', 'OP'],
  fantom: ['FTM', 'USDC', 'BOO', 'SPIRIT']
};

router.get('/chains', (req, res) => res.json(CHAINS));
router.get('/tokens/:chain', (req, res) => {
  const chain = req.params.chain.toLowerCase();
  res.json(TOKENS[chain] || []);
});

module.exports = router;
