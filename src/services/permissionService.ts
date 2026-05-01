import { prisma } from '../utils/prisma.js';

export const getUserPermissions = async (
  userId: string,
) => {
  const roles = await prisma.userRole.findMany({
    where: { userId },
    include: {
      role: {
        include: {
          permissions: {
            include: {
              permission: true,
            },
          },
        },
      },
    },
  });

  const permissions = new Set<string>();

  roles.forEach((r) => {
    r.role.permissions.forEach((p) => {
      permissions.add(p.permission.key);
    });
  });

  return Array.from(permissions);
};
