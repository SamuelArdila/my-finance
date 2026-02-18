import { StackServerApp } from "@stackframe/stack";

const mockUser = {
  id: 'test-user-123',
  email: 'test@example.com',
  displayName: 'Test User',
  emailVerified: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export async function getTestUser() {
  if (process.env.MOCK_AUTH !== 'true') {
    return null;
  }
  return mockUser;
}

export const stackServerApp = new StackServerApp({
  tokenStore: "nextjs-cookie",
});
