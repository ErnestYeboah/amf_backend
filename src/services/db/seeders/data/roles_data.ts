import type { Role } from "../../../../utils/types.js";

export const roleData: Role[] = [
  {
    role_type: "admin",
    description:
      "Has complete access to everything and can manage users amd collections",
  },
  {
    role_type: "user",
    description:
      "Has standard authorization to his/her own collection and profile",
  },
  {
    role_type: "editor",
    description: "Has permission to edit or manage other users and collections",
  },
];
