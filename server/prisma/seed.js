const { PrismaClient } = require('../generated/prisma');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  // Seed roles
  const roles = ['Admin', 'Officer', 'Citizen'];
  for (const roleName of roles) {
    await prisma.role.upsert({
      where: { RoleName: roleName },
      update: {},
      create: { RoleName: roleName },
    });
  }

  // Create demo Admin user
  const salt = await bcrypt.genSalt(10);
  const password = 'admin123'; // You can change this
  const passwordHash = await bcrypt.hash(password, salt);

  const adminRole = await prisma.role.findUnique({
    where: { RoleName: 'Admin' },
  });

  await prisma.user.upsert({
    where: { Email: 'admin@example.com' },
    update: {},
    create: {
      Name: 'Demo Admin',
      Email: 'admin@example.com',
      Mobile: '9999999999',
      Salt: salt,
      PasswordHash: passwordHash,
      RoleID: adminRole.RoleID,
      CreatedAt: new Date(),
    },
  });

  console.log('✅ Roles and demo admin user seeded');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
