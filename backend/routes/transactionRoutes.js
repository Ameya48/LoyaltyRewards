const express = require('express');
const { earnPoints, redeemPoints, getHistory, getAllTransactions } = require('../controllers/transactionController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/earn', auth, earnPoints);
router.post('/redeem', auth, redeemPoints);
router.get('/history', auth, getHistory);
router.get('/all', auth, getAllTransactions);

module.exports = router;
