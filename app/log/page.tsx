import WorkoutForm from "@/components/WorkoutForm";

export default function LogWorkoutPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Log Workout</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <WorkoutForm />
      </div>
    </div>
  );
}
