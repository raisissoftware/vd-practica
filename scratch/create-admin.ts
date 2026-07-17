import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  const email = "claudiu.baltariu@student.usv.ro";
  const password = "23yonut1287132005";
  
  const hashedPassword = hashPassword(password);
  
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: hashedPassword,
      role: "ADMIN",
      status: "ACTIVE",
    },
    create: {
      email,
      name: "Admin Claudiu",
      password: hashedPassword,
      role: "ADMIN",
      status: "ACTIVE",
    },
  });
  
  console.log("Admin created successfully:", user.email);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
