const UPDATES = [
  "Reminder: keep your pet hydrated in warm weather 🐾",
  "New grooming videos added to the Pet Care section 🎬",
  "Weekend Adoption Drive on Sep 6 — meet 20+ pets 🏠",
  "Free vaccination camp coming up on Sep 20 💉",
  "Tip: rotate toys weekly to keep pets mentally engaged 🧠"
];

let clockTimer = null;

export function startTicker() {
  const track = document.getElementById("ticker-track");
  if (!track) return;

  track.dataset.place = "Locating you…";
  buildTicker(track);
  requestLocation(track);

  if (clockTimer) clearInterval(clockTimer);
  clockTimer = setInterval(() => tickClock(track), 1000);
}

function requestLocation(track) {
  if (!("geolocation" in navigator)) {
    track.dataset.place = "Geolocation not supported";
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      track.dataset.place = `Lat ${latitude.toFixed(2)}, Long ${longitude.toFixed(2)}`;
      tickClock(track);
    },
    () => {
      track.dataset.place = "Location permission not granted";
      tickClock(track);
    },
    { timeout: 6000 }
  );
}

function buildTicker(track) {
  const items = [
    `📍 __PLACE__`,
    `🕒 __CLOCK__`,
    ...UPDATES
  ];

  track.innerHTML = "";
  // build the sequence twice so the CSS loop has no visible seam
  for (let copy = 0; copy < 2; copy++) {
    items.forEach((text, i) => {
      const span = document.createElement("span");
      if (text.includes("__PLACE__")) span.dataset.role = "place";
      if (text.includes("__CLOCK__")) span.dataset.role = "clock";
      span.textContent = text.replace("__PLACE__", track.dataset.place || "").replace("__CLOCK__", "");
      track.appendChild(span);
    });
  }
  tickClock(track);
}

function tickClock(track) {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const date = now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  track.querySelectorAll('[data-role="clock"]').forEach(span => {
    span.textContent = `🕒 ${date} — ${time}`;
  });
  track.querySelectorAll('[data-role="place"]').forEach(span => {
    span.textContent = `📍 ${track.dataset.place || "Locating…"}`;
  });
}
