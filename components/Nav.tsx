"use client";

import Link from "next/link";

// Only import Clerk hooks if available
let useUser: () => { isSignedIn: boolean; isLoaded: boolean };
let SignInButton: React.ComponentType<{
  mode: string;
  children: React.ReactNode;
}>;
let SignUpButton: React.ComponentType<{
  mode: string;
  children: React.ReactNode;
}>;
let UserButton: React.ComponentType;

try {
  const clerk = require("@clerk/nextjs");
  useUser = clerk.useUser;
  SignInButton = clerk.SignInButton;
  SignUpButton = clerk.SignUpButton;
  UserButton = clerk.UserButton;
} catch {
  // Clerk not available
}

const isClerkConfigured =
  typeof window !== "undefined"
    ? Boolean(
        (window as unknown as { __clerk_publishable_key?: string })
          .__clerk_publishable_key
      )
    : Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function Nav() {
  // In dev mode without Clerk, show simplified nav
  if (!isClerkConfigured || !useUser) {
    return (
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="font-bold text-xl text-gray-900">
              Workout Tracker
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-gray-900"
              >
                Dashboard
              </Link>
              <Link
                href="/log"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Log Workout
              </Link>
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                Dev Mode
              </span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // With Clerk configured
  const { isSignedIn, isLoaded } = useUser();

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-xl text-gray-900">
            Workout Tracker
          </Link>

          <div className="flex items-center gap-4">
            {!isLoaded ? (
              <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
            ) : isSignedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Dashboard
                </Link>
                <Link
                  href="/log"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Log Workout
                </Link>
                <UserButton />
              </>
            ) : (
              <>
                <SignInButton mode="modal">
                  <button className="text-gray-600 hover:text-gray-900">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Sign Up
                  </button>
                </SignUpButton>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
