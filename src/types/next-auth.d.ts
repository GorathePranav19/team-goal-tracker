import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";
import { WorkspaceRole } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role?: WorkspaceRole;
      workspaceId?: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role?: WorkspaceRole;
    workspaceId?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role?: WorkspaceRole;
    workspaceId?: string;
  }
}
