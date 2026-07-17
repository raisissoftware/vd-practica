// src/lib/prisma.ts
// Use createRequire to load the CJS-generated Prisma client in this ESM project.
// Vite's module runner doesn't respect nested package.json "type" fields,
// so a direct ESM import of the CJS generated code fails with "exports is not defined".
import { createRequire } from 'module';
import type { PrismaClient as PrismaClientType } from '../generated/prisma';

const require = createRequire(import.meta.url);
const { PrismaClient } = require('../generated/prisma') as { PrismaClient: new (...args: any[]) => PrismaClientType };

// Load the official better-sqlite3 adapter and configure it for local dev.
// The adapter expects a `url` field; prefer an env var `DATABASE_URL` when set.
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
const sqliteUrl = process.env.DATABASE_URL ?? 'file:./dev.db';
const sqliteAdapter = new PrismaBetterSqlite3({ url: sqliteUrl });

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClientType };

// Force reload of Prisma Client to pick up schema changes
if (process.env.NODE_ENV !== 'production') {
  delete globalForPrisma.prisma;
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: sqliteAdapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
