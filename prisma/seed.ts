import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@owoshop.tr";
  const passwordHash = await bcrypt.hash("admin123", 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    create: {
      email: adminEmail,
      passwordHash,
      name: "Yönetici",
      role: "ADMIN",
      balance: 1000,
    },
    update: {
      passwordHash,
      role: "ADMIN",
    },
  });

  const count = await prisma.product.count();
  if (count === 0) {
    await prisma.product.createMany({
      data: [
        {
          name: "Discord Nitro — 1 Aylık Anahtar",
          kind: "key",
          price: 199.99,
          stock: 50,
        },
        {
          name: "Steam Cüzdan Kodu 100₺",
          kind: "key",
          price: 100,
          stock: 25,
        },
        {
          name: "Örnek Genel Ürün",
          kind: "other",
          price: 49.99,
          stock: 100,
        },
      ],
    });
  }
}

main()
  .then(() => {
    console.log("Seed tamam.");
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
