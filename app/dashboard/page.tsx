import { getUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ActivityHeatmap from "@/components/ActivityHeatmap";
import WorkoutList from "@/components/WorkoutList";
import { format, startOfDay } from "date-fns";

export default async function DashboardPage() {
  const userId = await getUserId();

  const workouts = await prisma.workout.findMany({
    where: { userId },
    include: { exercises: true },
    orderBy: { date: "desc" },
  });

  // Aggregate workouts by date for heatmap
  const workoutCountByDate = workouts.reduce(
    (acc, workout) => {
      const dateKey = format(startOfDay(new Date(workout.date)), "yyyy-MM-dd");
      acc[dateKey] = (acc[dateKey] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const workoutDates = Object.entries(workoutCountByDate).map(
    ([date, count]) => ({
      date,
      count,
    })
  );

  // Calculate stats
  const totalWorkouts = workouts.length;
  const totalExercises = workouts.reduce(
    (sum, w) => sum + w.exercises.length,
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Track your fitness journey</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <p className="text-3xl font-bold text-gray-900">{totalWorkouts}</p>
          <p className="text-sm text-gray-500">Total Workouts</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <p className="text-3xl font-bold text-gray-900">{totalExercises}</p>
          <p className="text-sm text-gray-500">Total Exercises</p>
        </div>
      </div>

      {/* Activity Heatmap */}
      <ActivityHeatmap workoutDates={workoutDates} />

      {/* Recent Workouts */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Workouts
        </h2>
        <WorkoutList workouts={JSON.parse(JSON.stringify(workouts))} />
      </div>
    </div>
  );
}
