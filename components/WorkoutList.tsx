"use client";

import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  load: number;
}

interface Workout {
  id: string;
  date: string;
  notes: string | null;
  exercises: Exercise[];
}

interface WorkoutListProps {
  workouts: Workout[];
}

export default function WorkoutList({ workouts }: WorkoutListProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this workout?")) return;

    setDeletingId(id);
    try {
      await fetch(`/api/workouts/${id}`, { method: "DELETE" });
      router.refresh();
    } catch (error) {
      console.error("Failed to delete:", error);
    } finally {
      setDeletingId(null);
    }
  };

  if (workouts.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No workouts logged yet.</p>
        <p className="text-gray-400 text-sm mt-1">
          Click &quot;Log Workout&quot; to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {workouts.map((workout) => (
        <div
          key={workout.id}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-5"
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-semibold text-gray-900">
                {format(new Date(workout.date), "EEEE, MMMM d, yyyy")}
              </h3>
              {workout.notes && (
                <p className="text-sm text-gray-500 mt-1">{workout.notes}</p>
              )}
            </div>
            <button
              onClick={() => handleDelete(workout.id)}
              disabled={deletingId === workout.id}
              className="text-sm text-red-500 hover:text-red-700 disabled:opacity-50"
            >
              {deletingId === workout.id ? "Deleting..." : "Delete"}
            </button>
          </div>

          <div className="space-y-2">
            {workout.exercises.map((exercise) => (
              <div
                key={exercise.id}
                className="flex justify-between items-center py-2 border-t border-gray-100"
              >
                <span className="font-medium text-gray-800">
                  {exercise.name}
                </span>
                <span className="text-gray-600 text-sm">
                  {exercise.sets} sets × {exercise.reps} reps @{" "}
                  {exercise.load} lbs
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
