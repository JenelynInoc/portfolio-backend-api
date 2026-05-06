import { prisma } from '../src/lib/prisma';

async function reset() {
  await prisma.user.deleteMany({});
  console.log('Cleaned up users table for a fresh test!');
}

reset();
