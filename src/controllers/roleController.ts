import { Request, Response } from 'express';
import { prisma } from '../utils/prisma.js';

export const createRole = async (
  req: Request,
  res: Response,
) => {
  const { name, tenantId } = req.body;

  const role = await prisma.role.create({
    data: {
      name,
      tenantId,
    },
  });

  res.json(role);
};

export const assignPermissions = async (
  req: Request,
  res: Response,
) => {
  const { roleId, permissionKeys } = req.body;

  const permissions = await prisma.permission.findMany({
    where: {
      key: { in: permissionKeys },
    },
  });

  const data = permissions.map((p) => ({
    roleId,
    permissionId: p.id,
  }));

  await prisma.rolePermission.createMany({
    data,
    skipDuplicates: true,
  });

  res.json({ message: 'Permissions assigned' });
};
