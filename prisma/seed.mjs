import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const defaultEmail = "admin@sena.edu";

  await prisma.user.upsert({
    where: { email: defaultEmail },
    update: {},
    create: {
      name: "Sena Admin",
      email: defaultEmail,
      password: "secret123",
      todos: {
        create: [
          {
            title: "Plan your first task",
            description: "Use the Sena crud dashboard to manage your todos.",
          },
        ],
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed", error);
    await prisma.$disconnect();
    process.exit(1);
  });
