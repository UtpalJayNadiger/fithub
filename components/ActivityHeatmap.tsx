"use client";

import {
  eachDayOfInterval,
  format,
  startOfWeek,
  subDays,
  isSameDay,
} from "date-fns";

interface WorkoutDate {
  date: string;
  count: number;
}

interface ActivityHeatmapProps {
  workoutDates: WorkoutDate[];
}

export default function ActivityHeatmap({
  workoutDates,
}: ActivityHeatmapProps) {
  const today = new Date();
  const startDate = subDays(today, 364);
  const adjustedStart = startOfWeek(startDate);

  const days = eachDayOfInterval({ start: adjustedStart, end: today });

  const getWorkoutCount = (date: Date): number => {
    const found = workoutDates.find((w) => isSameDay(new Date(w.date), date));
    return found?.count || 0;
  };

  const getIntensityClass = (count: number): string => {
    if (count === 0) return "bg-gray-100";
    if (count === 1) return "bg-green-200";
    if (count === 2) return "bg-green-400";
    return "bg-green-600";
  };

  const weeks: Date[][] = [];
  let currentWeek: Date[] = [];

  days.forEach((day, index) => {
    currentWeek.push(day);
    if (currentWeek.length === 7 || index === days.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  const months: { name: string; startWeek: number }[] = [];
  let currentMonth = "";

  weeks.forEach((week, weekIndex) => {
    const firstDayOfWeek = week[0];
    const monthName = format(firstDayOfWeek, "MMM");
    if (monthName !== currentMonth) {
      months.push({ name: monthName, startWeek: weekIndex });
      currentMonth = monthName;
    }
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Workout Activity
      </h2>

      <div className="overflow-x-auto">
        <div className="inline-block">
          <div className="flex text-xs text-gray-400 mb-1 ml-8">
            {months.map((month, i) => (
              <div
                key={i}
                className="absolute"
                style={{ marginLeft: month.startWeek * 14 + 32 }}
              >
                {month.name}
              </div>
            ))}
          </div>

          <div className="flex gap-1 mt-6">
            <div className="flex flex-col text-xs text-gray-400 mr-2 justify-between h-[98px]">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((day, dayIndex) => {
                  const count = getWorkoutCount(day);
                  return (
                    <div
                      key={dayIndex}
                      className={`w-3 h-3 rounded-sm ${getIntensityClass(count)} cursor-pointer transition-transform hover:scale-125`}
                      title={`${format(day, "MMM d, yyyy")}: ${count} workout${count !== 1 ? "s" : ""}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
            <span>Less</span>
            <div className="w-3 h-3 rounded-sm bg-gray-100" />
            <div className="w-3 h-3 rounded-sm bg-green-200" />
            <div className="w-3 h-3 rounded-sm bg-green-400" />
            <div className="w-3 h-3 rounded-sm bg-green-600" />
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
