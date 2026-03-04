import { useEffect, useState } from "react";
import { getHabits, updateHabit, addHabit, deleteHabit } from "./db/habitDB";
import HabitCard from "./components/HabitCard";
import AddHabitModal from "./components/AddHabitModal";
import Analytics from "./components/Analytics";
import { getToday, calculateStreak } from "./utils/streakUtils";
import { requestNotificationPermission, sendHabitReminder } from "./utils/notificationUtils";
import "./App.css";

function App() {
  const [habits, setHabits] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadHabits();

    // Mock reminder every 1 minute
    const reminderInterval = setInterval(() => {
      sendHabitReminder();
    }, 60000);

    return () => clearInterval(reminderInterval);
  }, []);

  const loadHabits = async () => {
    const data = await getHabits();
    setHabits(data || []);
  };

  const handleAddHabit = async (habit) => {
    await addHabit(habit);
    loadHabits();
  };

  const handleDeleteHabit = async (id) => {
    await deleteHabit(id);
    loadHabits();
  };

  const handleCheck = async (habit) => {
    const today = getToday();

    if (habit.checkIns?.includes(today)) {
      alert("Already completed today!");
      return;
    }

    const updatedHabit = {
      ...habit,
      checkIns: [...(habit.checkIns || []), today],
    };

    await updateHabit(updatedHabit);

    setHabits((prev) =>
      prev.map((h) =>
        h.id === habit.id ? updatedHabit : h
      )
    );
  };

  const streaks = habits.map((h) =>
    calculateStreak(h.checkIns || [])
  );

  const currentStreak =
    streaks.length > 0 ? Math.max(...streaks) : 0;

  const longestStreak = currentStreak;

  const completion =
    habits.length > 0
      ? Math.round(
          (streaks.reduce((a, b) => a + b, 0) /
            (habits.length * 30)) *
            100
        )
      : 0;

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex justify-center">
      <div className="w-full max-w-md px-6 py-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-emerald-500">
            Habit Tracker
          </h1>

          <div className="flex gap-2">

            {/* Enable Reminder Button */}
            <button
              onClick={requestNotificationPermission}
              className="bg-zinc-700 px-3 py-2 rounded-xl text-sm hover:bg-zinc-600"
            >
              Enable Reminder
            </button>

            {/* Add Habit Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-emerald-500 text-black px-4 py-2 rounded-xl font-semibold hover:opacity-90 transition"
            >
              + Add
            </button>

          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <StatCard value={currentStreak} label="Current" />
          <StatCard value={longestStreak} label="Longest" />
          <StatCard value={`${completion}%`} label="Completion" />
        </div>

        {/* Analytics Chart */}
        <Analytics habits={habits} />

        {/* Habit List */}
        {habits.length === 0 ? (
          <div className="text-center text-zinc-500 mt-12">
            No habits yet. Click + Add to create one.
          </div>
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              name={habit.name}
              streak={calculateStreak(habit.checkIns)}
              onCheck={() => handleCheck(habit)}
              onDelete={() => handleDeleteHabit(habit.id)}
            />
          ))
        )}
      </div>

      {/* Add Habit Modal */}
      <AddHabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddHabit}
      />
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="bg-zinc-900/70 backdrop-blur-sm border border-zinc-800 p-4 rounded-2xl text-center">
      <p className="text-xl font-bold">{value}</p>
      <p className="text-xs text-zinc-400">{label}</p>
    </div>
  );
}

export default App;