const express = require('express');
const { getLeaderboard, checkIn } = require('../controllers/gamificationController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/leaderboard', getLeaderboard);
router.post('/check-in', auth, checkIn);

module.exports = router;
