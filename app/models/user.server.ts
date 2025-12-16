import type { User } from "@prisma/client";
import bcrypt from "bcryptjs";

import { db } from "~/utils/db.server";

export type { User } from "@prisma/client";

export async function getUserById(id: User["id"]) {
  return db.user.findUnique({ where: { id } });
}

export async function getUserByEmail(email: User["email"]) {
  return db.user.findUnique({ where: { email } });
}

export async function createUser({
  email,
  password,
  name,
}: {
  email: User["email"];
  password: string;
  name: User["name"];
}) {
  // Check if user already exists with the given email
  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    return { error: "User already exists" };
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const userName = await db.generatedUsername.findFirst({
    where: {
      isUsed: false, // Only get usernames that have not been used
    },
    orderBy: {
      username: "desc",
    },
  });

  const user = await db.user.create({
    data: {
      email,
      name,
      role: "HUMAN",
      passwordHash: hashedPassword,
      username: userName?.username,
    },
  });
  if (userName?.username) {
    await db.generatedUsername.update({
      where: {
        id: userName.id, // Ensure that the correct username is updated by its unique ID
      },
      data: {
        isUsed: true, // Set isUsed to true to prevent it from being chosen again
      },
    });
  }
  return user;
}

export async function deleteUserByEmail(email: User["email"]) {
  return db.user.delete({ where: { email } });
}

export async function verifyLogin(email: User["email"], password: string) {
  const user = await db.user.findUnique({
    where: {
      email,
    },
  });

  if (!user?.passwordHash) return false;

  const isValid = await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    return false;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash: _password, ...userWithoutPassword } = user;

  return userWithoutPassword;
}
