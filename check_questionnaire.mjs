import 'dotenv/config';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { PrismaClient } = require('./src/generated/prisma');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const sqliteUrl = process.env.DATABASE_URL ?? 'file:./dev.db';
const sqliteAdapter = new PrismaBetterSqlite3({ url: sqliteUrl });
const prisma = new PrismaClient({ adapter: sqliteAdapter });

async function main() {
  const questionnaires = await prisma.questionnaire.findMany({ include: { questions: true } });
  console.log(JSON.stringify(questionnaires, null, 2));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
