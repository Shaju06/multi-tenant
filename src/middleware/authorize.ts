import type { NextFunction, Response } from 'express';
import { getUserPermissions } from '../services/permissionService.js';
import type { CustomRequest } from '../types/express.d.js';

export const authorize = (requiredPermission: string) => {
  return async (
    req: CustomRequest,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const user = req.user;

      if (!user) {
        return res
          .status(401)
          .json({ message: 'Unauthorized' });
      }

      const permissions = await getUserPermissions(
        user.userId,
      );

      if (!permissions.includes(requiredPermission)) {
        return res.status(403).json({
          message: 'Access denied',
          required: requiredPermission,
        });
      }

      next();
    } catch (error) {
      return res
        .status(500)
        .json({ message: 'Error checking permissions' });
    }
  };
};
