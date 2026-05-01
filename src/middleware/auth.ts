import type { NextFunction, Response } from 'express';
import type { CustomRequest } from '../types/express.js';
import { verifyToken } from '../utils/jwt.js';

export const authMiddleware = (
  req: CustomRequest,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: 'No token' });
  }

  try {
    const decoded = verifyToken(token) as any;

    req.user = {
      userId: decoded.userId,
      tenantId: decoded.tenantId,
    };

    next();
  } catch {
    return res
      .status(401)
      .json({ message: 'Invalid token' });
  }
};
