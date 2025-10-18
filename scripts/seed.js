const { PrismaClient } = require('../backend/node_modules/@prisma/client');
const bcrypt = require('../backend/node_modules/bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@propsync.com' },
    update: {},
    create: {
      email: 'admin@propsync.com',
      password: await bcrypt.hash('password123', 10),
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  const accountant = await prisma.user.upsert({
    where: { email: 'accountant@propsync.com' },
    update: {},
    create: {
      email: 'accountant@propsync.com',
      password: await bcrypt.hash('password123', 10),
      name: 'Accountant User',
      role: 'ACCOUNTANT',
    },
  });

  const tenant = await prisma.user.upsert({
    where: { email: 'tenant@propsync.com' },
    update: {},
    create: {
      email: 'tenant@propsync.com',
      password: await bcrypt.hash('password123', 10),
      name: 'Tenant User',
      role: 'TENANT',
    },
  });

  // Create properties
  const property1 = await prisma.property.create({
    data: {
      name: 'Downtown Apartment',
      address: '123 Main St, City, State',
      rent: 1500.00,
      size: 800.0,
      status: 'AVAILABLE',
      ownerId: admin.id,
    },
  });

  const property2 = await prisma.property.create({
    data: {
      name: 'Suburban House',
      address: '456 Oak Ave, Suburb, State',
      rent: 2200.00,
      size: 1500.0,
      status: 'OCCUPIED',
      ownerId: admin.id,
      tenantId: tenant.id,
    },
  });

  // Create contracts
  const contract1 = await prisma.contract.create({
    data: {
      tenantId: tenant.id,
      propertyId: property2.id,
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-01-01'),
      annualRent: 26400.00, // 2200 * 12
      dailyRent: 72.33, // 26400 / 365
      monthlyRent: 2200.00, // 26400 / 12
      status: 'ACTIVE',
    },
  });

  // Create invoices
  await prisma.invoice.create({
    data: {
      contractId: contract1.id,
      userId: tenant.id,
      amount: 2200.00,
      dueDate: new Date('2024-02-01'),
      status: 'PAID',
    },
  });

  await prisma.invoice.create({
    data: {
      contractId: contract1.id,
      userId: tenant.id,
      amount: 2200.00,
      dueDate: new Date('2024-03-01'),
      status: 'UNPAID',
    },
  });

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
