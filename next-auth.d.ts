import { Roles } from "./consts/roles";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      role: Roles;
    };
  }

  interface User {
    id: string;
    email: string;
    role: Roles;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    email: string;
    role: Roles;
  }
}
