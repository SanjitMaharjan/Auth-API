const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);


router.get('/admin-dashboard', protect, authorize('admin'), (req, res) => {
  res.status(200).json({ success: true, message: 'Welcome to the admin dashboard' });
});


router.get('/merchant-dashboard', protect, authorize('merchant', 'admin'), (req, res) => {
  res.status(200).json({ success: true, message: 'Welcome to the merchant dashboard' });
});

module.exports = router;
