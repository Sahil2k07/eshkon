import { Roles } from "./consts/roles";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      role: Roles;
    };
  }
}
