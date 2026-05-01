import { prisma } from '../src/utils/prisma.js';

async function main() {
  const permissions = [
    'create_user',
    'view_user',
    'delete_user',
    'assign_role',
  ];

  for (const key of permissions) {
    await prisma.permission.upsert({
      where: { key },
      update: {},
      create: { key },
    });
  }

  console.log('Permissions seeded');
}

main();
