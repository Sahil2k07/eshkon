import { Roles as AppRoles } from "@/consts/roles";
import { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "./prisma";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Select Role",
      credentials: {
        role: {
          label: "Role",
          type: "select",
          options: Object.values(AppRoles),
        },
      },
      async authorize(credentials) {
        if (!credentials || !credentials.role) return null;

        const user = await prisma.user.findFirst({
          where: { role: credentials.role as any },
        });

        if (!user) return null;

        const roleMapped: AppRoles =
          AppRoles[user.role as keyof typeof AppRoles];

        return {
          id: user.id.toString(),
          name: user.name,
          email: user.email,
          role: roleMapped,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/signin",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.id as string;
        session.user.role = token.role as AppRoles;
        session.user.email = token.email as string;
      }
      return session;
    },
  },
};
