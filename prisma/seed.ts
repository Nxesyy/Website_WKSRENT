import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const rootEmail = 'root@system.com';
  const rootPassword = 'rootpassword123';
  const hashedPassword = await bcrypt.hash(rootPassword, 10);

  const root = await prisma.user.upsert({
    where: { email: rootEmail },
    update: { phone: null },
    create: {
      email: rootEmail,
      name: 'System Root',
      password: hashedPassword,
      role: 'ROOT',
      isActive: true,
    },
  });

  console.log({ root });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
