import bcrypt from 'bcrypt';
import { Response } from 'express';
import type { CustomRequest } from '../types/express.js';
import { generateToken } from '../utils/jwt.js';
import { prisma } from '../utils/prisma.js';

export const login = async (
  req: CustomRequest,
  res: Response,
) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user)
    return res
      .status(404)
      .json({ message: 'User not found' });

  const valid = await bcrypt.compare(
    password,
    user.password,
  );

  if (!valid)
    return res
      .status(401)
      .json({ message: 'Invalid credentials' });

  const token = generateToken({
    userId: user.id,
    tenantId: user.tenantId,
  });

  res.json({ token });
};
