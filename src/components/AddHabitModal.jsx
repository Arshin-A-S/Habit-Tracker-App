import { useState } from "react";

function AddHabitModal({ isOpen, onClose, onSave }) {
  const [name, setName] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      checkIns: [],
    });

    setName("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="bg-zinc-900 p-6 rounded-2xl w-80 border border-zinc-800">

        <h2 className="text-lg font-semibold mb-4 text-emerald-500">
          Add New Habit
        </h2>

        <input
          type="text"
          placeholder="Habit name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-zinc-800 p-3 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-emerald-500"
        />

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-zinc-700 hover:bg-zinc-600 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition"
          >
            Save
          </button>

        </div>
      </div>
    </div>
  );
}

export default AddHabitModal;