import { auth } from "@clerk/nextjs/server";

const DEV_USER_ID = "dev-user-123";

export async function getUserId(): Promise<string> {
  // If Clerk is configured, use it
  if (
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
    process.env.CLERK_SECRET_KEY
  ) {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");
    return userId;
  }

  // Otherwise use dev user
  return DEV_USER_ID;
}

export function isClerkConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
      process.env.CLERK_SECRET_KEY
  );
}
