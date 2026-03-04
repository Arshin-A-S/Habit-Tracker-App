function HabitCard({ name, streak, onCheck, onDelete }) {
  return (
    <div
      className="bg-zinc-900/70 backdrop-blur-sm p-5 rounded-2xl flex justify-between items-center 
      border border-zinc-800 hover:border-emerald-500/40 
      hover:shadow-lg hover:shadow-emerald-500/10 
      transition-all duration-300 mb-4"
    >
      <div>
        <h2 className="font-semibold text-lg">{name}</h2>
        <p className="text-sm text-zinc-400">
          🔥 {streak} day streak
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onCheck}
          className="bg-emerald-500 text-black px-4 py-2 rounded-xl font-semibold 
          hover:bg-emerald-400 active:scale-95 transition-all"
        >
          ✓
        </button>

        <button
          onClick={onDelete}
          className="bg-red-500 px-3 py-2 rounded-xl hover:bg-red-400 transition"
        >
          🗑
        </button>
      </div>
    </div>
  );
}

export default HabitCard;