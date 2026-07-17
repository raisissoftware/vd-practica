import 'dotenv/config';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { PrismaClient } = require('./src/generated/prisma');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

const sqliteUrl = process.env.DATABASE_URL ?? 'file:./dev.db';
const sqliteAdapter = new PrismaBetterSqlite3({ url: sqliteUrl });
const prisma = new PrismaClient({ adapter: sqliteAdapter });

async function main() {
  try {
    // Update the questionnaire title
    const updated = await prisma.questionnaire.updateMany({
      where: { title: 'HR Maturity Map' },
      data: { title: 'Formular pt analiza' }
    });
    
    console.log(`Updated ${updated.count} questionnaire(s) with new title.`);
    
    // Verify the update
    const questionnaires = await prisma.questionnaire.findMany();
    console.log('Current questionnaires:', questionnaires);
  } catch (error) {
    console.error('Error updating questionnaire:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
