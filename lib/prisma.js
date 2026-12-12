import "server-only";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/index.js";

const globalForPrisma = globalThis;
const connectionString = process.env.DATABASE_URL;

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg(
      new Pool({
        connectionString,
        max: 5,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 20000,
        ssl: {rejectUnauthorized: false},
        allowExitOnIdle: true,
      }),
    ),
  });

if (!globalForPrisma.prisma) {
  globalForPrisma.prisma = prisma;
}

export { prisma };