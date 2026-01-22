import express from 'express';
import passport from 'passport';
import {
  registerUser,
  loginUser,
  getUserProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public Routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Google OAuth Routes
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/login', session: false }),
  (req, res) => {
    // Successful authentication, generate JWT and redirect or respond
    const user = req.user;
    const token = user ? user.generateToken?.() : null;

    // If user model does not have generateToken method, generate JWT here
    // For now, redirect to frontend with token as query param

    if (token) {
      // Redirect to frontend with token
      res.redirect(`${process.env.CLIENT_URL}/oauth-callback?token=${token}`);
    } else {
      res.redirect(`${process.env.CLIENT_URL}/login`);
    }
  }
);

// Protected Routes
router.get('/profile', protect, getUserProfile);

export default router;
