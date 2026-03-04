import { openDB } from "idb";

const DB_NAME = "habit-tracker-db";
const STORE = "habits";

async function getDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, {
          keyPath: "id",
          autoIncrement: true,
        });
      }
    },
  });
}

export async function getHabits() {
  const db = await getDB();
  return db.getAll(STORE);
}

export async function addHabit(habit) {
  const db = await getDB();
  return db.add(STORE, habit);
}

export async function updateHabit(habit) {
  const db = await getDB();
  return db.put(STORE, habit);
}

export async function deleteHabit(id) {
  const db = await getDB();
  return db.delete(STORE, id);
}

// Habit Structure
// {
//   id: 1,
//   name: "Workout",
//   createdAt: "2026-02-28",
//   checkIns: ["2026-02-28", "2026-03-01"]
// }