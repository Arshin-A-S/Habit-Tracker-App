export function getToday() {
  return new Date().toISOString().split("T")[0];
}

export function calculateStreak(checkIns) {
  if (!checkIns || checkIns.length === 0) return 0;

  const dates = checkIns
    .map((d) => new Date(d))
    .sort((a, b) => b - a);

  let streak = 0;
  let current = new Date();

  for (let date of dates) {
    const diff =
      (current - date) / (1000 * 60 * 60 * 24);

    if (diff >= 0 && diff < 1.5) {
      streak++;
      current.setDate(current.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}