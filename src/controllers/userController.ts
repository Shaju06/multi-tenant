import { Request, Response } from 'express';
import { prisma } from '../utils/prisma.js';

export const assignRoleToUser = async (
  req: Request,
  res: Response,
) => {
  const { userId, roleId } = req.body;

  await prisma.userRole.create({
    data: {
      userId,
      roleId,
    },
  });

  res.json({ message: 'Role assigned to user' });
};
