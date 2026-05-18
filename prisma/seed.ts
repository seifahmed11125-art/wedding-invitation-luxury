import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

async function main() {
  console.log("🌱 Seeding database...");

  const adminEmail = process.env.ADMIN_EMAIL || "admin@wedding.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123456";

  const existingUser = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingUser) {
    const hashedPassword = await bcrypt.hash(adminPassword, 12);
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        name: "Admin",
      },
    });
    console.log(`✅ Admin user created: ${adminEmail}`);
  } else {
    console.log(`ℹ️  Admin user already exists: ${adminEmail}`);
  }

  await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: {},
    create: { id: "settings" },
  });

  await prisma.heroSection.upsert({
    where: { id: "hero" },
    update: {},
    create: { id: "hero" },
  });

  await prisma.countdownSection.upsert({
    where: { id: "countdown" },
    update: {},
    create: { id: "countdown" },
  });

  await prisma.eventDetailsSection.upsert({
    where: { id: "event" },
    update: {},
    create: { id: "event" },
  });

  await prisma.locationSection.upsert({
    where: { id: "location" },
    update: {},
    create: { id: "location" },
  });

  await prisma.closingSection.upsert({
    where: { id: "closing" },
    update: {},
    create: { id: "closing" },
  });

  console.log("✅ All default sections created");
  console.log("🌱 Seed complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
