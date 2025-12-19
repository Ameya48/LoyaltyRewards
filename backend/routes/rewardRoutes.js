const express = require('express');
const { getRewards, redeemReward, getMyRewards } = require('../controllers/rewardController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', auth, getRewards);
router.post('/:id/redeem', auth, redeemReward);
router.get('/my-rewards', auth, getMyRewards);

module.exports = router;
