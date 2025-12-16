import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

import { adjectives, nouns } from "~/data/words.server";

const prisma = new PrismaClient();
const BATCH_SIZE = 500;

async function seed() {
  const email = "sm2167198@mail.com";

  // cleanup the existing database
  await prisma.user.delete({ where: { email } }).catch(() => {
    // no worries if it doesn't exist yet
  });

  const hashedPassword = await bcrypt.hash("racheliscool", 10);

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: hashedPassword,
      name: "Suman Mandal",
      role: "HUMAN",
    },
  });

  console.log(`User created with ID: ${user.id}`);

  // Array to hold all the possible combinations
  const usernameCombinations: { username: string; isUsed: boolean }[] = [];

  // Generate all combinations of adjectives and nouns
  adjectives.forEach((adjective) => {
    nouns.forEach((noun) => {
      const username = `${adjective}${noun}`;
      usernameCombinations.push({ username, isUsed: false });
    });
  });

  console.log(`Total usernames to insert: ${usernameCombinations.length}`);

  // Insert in batches
  for (let i = 0; i < usernameCombinations.length; i += BATCH_SIZE) {
    const batch = usernameCombinations.slice(i, i + BATCH_SIZE);

    // Insert current batch
    await prisma.generatedUsername.createMany({
      data: batch,
    });

    console.log(
      `Inserted batch ${Math.floor(i / BATCH_SIZE) + 1} of ${Math.ceil(usernameCombinations.length / BATCH_SIZE)}`,
    );
  }

  console.log(`Successfully seeded ${usernameCombinations.length} usernames.`);

  console.log(`Database has been seeded. 🌱`);
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
