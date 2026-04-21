import { z } from "zod";

export function registerTools(server) {
  // Tool 1: Get user info
  server.tool(
    "getUserInfo",
    "Fetch user info by ID",
    {
      userId: z.string().min(1),
    },
    async ({ userId }) => {
      const users = {
        "123": { id: "123", name: "Alice", email: "alice@example.com" },
        "456": { id: "456", name: "Bob", email: "bob@example.com" },
      };
      const user = users[userId];
      if (!user) throw new Error("User not found");
      return { user };
    }
  );

  // Tool 2: Update user email
  server.tool(
    "updateUserEmail",
    "Update a user’s email",
    {
      userId: z.string().min(1),
      newEmail: z.string().email(),
    },
    async ({ userId, newEmail }) => {
      const users = {
        "123": { id: "123", name: "Alice", email: "alice@example.com" },
        "456": { id: "456", name: "Bob", email: "bob@example.com" },
      };
      const user = users[userId];
      if (!user) throw new Error("User not found");
      user.email = newEmail;
      return { user };
    }
  );
}
