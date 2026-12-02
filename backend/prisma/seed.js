import "dotenv/config";
import bcrypt from "bcryptjs";
import prisma from "../src/config/prisma.js";

async function main() {
  const email = "admin@rajalakshmiagency.com";
  const password = process.env.ADMIN_INITIAL_PASSWORD;

  if (!password || password.length < 12) {
    throw new Error("Set a strong ADMIN_INITIAL_PASSWORD (minimum 12 characters)");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await prisma.admin.upsert({
    where: { email },
    update: {
      password: hashedPassword
    },
    create: {
      name: "Agency Admin",
      email,
      password: hashedPassword
    }
  });

  console.log("Initial admin account created/updated");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });