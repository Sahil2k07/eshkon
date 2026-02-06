import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";
import { Roles } from "@/consts/roles";

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
});

const prisma = new PrismaClient({
  adapter,
});

export async function seedUser() {
  await prisma.user.create({
    data: {
      id: 1,
      email: "alice@prisma.io",
      role: Roles.EDITOR,
      name: "Guest user",
    },
  });
}

seedUser();
