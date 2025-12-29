import { isClerkConfigured } from "@/lib/auth";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Home() {
  // In dev mode without Clerk, redirect straight to dashboard
  if (!isClerkConfigured()) {
    redirect("/dashboard");
  }

  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Workout Tracker</h1>
      <p className="text-xl text-gray-600 mb-8 text-center max-w-md">
        Track your reps, sets, and load. See your progress over time with a
        GitHub-style activity heatmap.
      </p>
      <div className="flex gap-4">
        <Link
          href="/sign-up"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700"
        >
          Get Started
        </Link>
        <Link
          href="/sign-in"
          className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg text-lg font-medium hover:bg-gray-50"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
