export function requestNotificationPermission() {
  if (!("Notification" in window)) {
    alert("This browser does not support notifications.");
    return;
  }

  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      new Notification("Habit Tracker", {
        body: "Notifications enabled! We'll remind you about your habits.",
      });
    }
  });
}

export function sendHabitReminder() {
  if (Notification.permission === "granted") {
    new Notification("Habit Reminder 🔔", {
      body: "Don't forget to complete your habits today!",
    });
  }
}