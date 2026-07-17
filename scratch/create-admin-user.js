const { PrismaClient } = require("@prisma/client");
const crypto = require("crypto");

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  const email = "admin@vreaudigitalizare.eu";
  const password = "AdminUSV2026!";
  const hashedPassword = hashPassword(password);

  console.log(`Creating/updating admin user: ${email}`);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: hashedPassword,
      role: "ADMIN",
      status: "ACTIVE",
    },
    create: {
      email,
      name: "Admin General",
      password: hashedPassword,
      role: "ADMIN",
      status: "ACTIVE",
    },
  });

  console.log("Admin user created/updated successfully:", {
    id: user.id,
    email: user.email,
    role: user.role,
    status: user.status,
  });
  console.log(`You can now log in with email: ${email} and password: ${password}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
