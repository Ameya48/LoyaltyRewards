const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const adminAuth = require('../middleware/adminMiddleware');
const {
    getAllUsers,
    awardPoints,
    banUser,
    unbanUser,
} = require('../controllers/adminController');

// All routes require authentication and admin privileges
router.get('/users', auth, adminAuth, getAllUsers);
router.post('/award-points', auth, adminAuth, awardPoints);
router.post('/ban/:userId', auth, adminAuth, banUser);
router.post('/unban/:userId', auth, adminAuth, unbanUser);

module.exports = router;
