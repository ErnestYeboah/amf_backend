import type { Permissions } from "../../../../utils/types.js";

const adminPermissions: Permissions[] = [
  {
    role: "admin",
    collection: "Products",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: false,
  },
  {
    role: "admin",
    collection: "Favorites",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: false,
  },
  {
    role: "admin",
    collection: "Cart",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: false,
  },
  {
    role: "admin",
    collection: "History",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: false,
  },
];

const editorPermissions: Permissions[] = [
  {
    role: "editor",
    collection: "Products",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: false,
  },
  {
    role: "editor",
    collection: "Favorites",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: false,
  },
  {
    role: "editor",
    collection: "Cart",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: false,
  },
  {
    role: "editor",
    collection: "History",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: false,
  },
];

const userPermissions: Permissions[] = [
  {
    role: "user",
    collection: "Products",
    create: false,
    read: true,
    update: false,
    delete: false,
    own_only: true,
  },
  {
    role: "user",
    collection: "Favorites",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: true,
  },
  {
    role: "user",
    collection: "Cart",
    create: true,
    read: true,
    update: true,
    delete: true,
    own_only: true,
  },
  {
    role: "user",
    collection: "History",
    create: true,
    read: true,
    update: false,
    delete: true,
    own_only: true,
  },
];

export const permissionData: Permissions[] = [
  ...adminPermissions,
  ...editorPermissions,
  ...userPermissions,
];
