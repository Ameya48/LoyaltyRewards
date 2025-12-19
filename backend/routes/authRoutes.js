const express = require('express');
const { register, login, getProfile, redeemReferral } = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/redeem-referral', auth, redeemReferral);
router.get('/me', auth, getProfile);

module.exports = router;
