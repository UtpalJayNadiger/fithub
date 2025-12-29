import { getUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const userId = await getUserId();

    const workouts = await prisma.workout.findMany({
      where: { userId },
      include: { exercises: true },
      orderBy: { date: "desc" },
    });

    return NextResponse.json(workouts);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getUserId();

    const body = await request.json();
    const { date, notes, exercises } = body;

    const workout = await prisma.workout.create({
      data: {
        userId,
        date: new Date(date),
        notes,
        exercises: {
          create: exercises.map(
            (ex: { name: string; sets: number; reps: number; load: number }) => ({
              name: ex.name,
              sets: ex.sets,
              reps: ex.reps,
              load: ex.load,
            })
          ),
        },
      },
      include: { exercises: true },
    });

    return NextResponse.json(workout, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
