import express from 'express';
import {
  assignPermissions,
  createRole,
} from '../controllers/roleController.js';
import { authMiddleware } from '../middleware/auth.js';
import { authorize } from '../middleware/authorize.js';

const router = express.Router();

router.post(
  '/',
  authMiddleware,
  authorize('create_user'),
  createRole,
);

router.post(
  '/permissions',
  authMiddleware,
  authorize('assign_role'),
  assignPermissions,
);

export default router;
