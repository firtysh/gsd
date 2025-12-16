import { PrismaClient } from "@prisma/client";

import { singleton } from "~/utils/singleton.server";

// Create a singleton instance for PrismaClient
export const db = singleton("prisma", () => new PrismaClient());
