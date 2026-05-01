import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { authorize } from '../middleware/authorize.js';

const router = express.Router();

router.get(
  '/users',
  authMiddleware,
  authorize('view_user'),
  async (req, res) => {
    res.json({ message: 'Users fetched' });
  },
);

export default router;
