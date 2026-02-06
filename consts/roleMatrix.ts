import { Permissions } from "./permissions";
import { Roles } from "./roles";

export const RoleMatrix: Record<Roles, Permissions[]> = {
  [Roles.USER]: [],
  [Roles.EDITOR]: [],
  [Roles.ADMIN]: [],
  [Roles.SUPER_ADMIN]: [],
};
