// lib/prisma.ts
// Add this temporarily at the top
console.log('🔍 DATABASE_URL exists:', !!process.env.DATABASE_URL);
console.log("🔍 DATABASE_URL:", process.env.DATABASE_URL);
console.log('🔍 DATABASE_URL preview:', process.env.DATABASE_URL?.substring(0, 30) + '...');

import { PrismaClient } from "@/lib/generated/prisma"; // ✅ use correct alias/path

// Use a global variable to avoid multiple instances in dev
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
