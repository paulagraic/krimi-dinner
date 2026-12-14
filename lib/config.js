// Gästeliste & Gastgeberin. Hier ändern, falls jemand dazukommt oder absagt.
export const PLAYERS = ["Alice", "Selma", "Laura", "Paula", "Tim", "Dominik"];
// Rollen werden passend zum Geschlecht verteilt (w/m).
export const GENDER = { Alice: "w", Selma: "w", Laura: "w", Paula: "w", Tim: "m", Dominik: "m" };
// Diese Personen werden nie als Täter*in gezogen.
export const NEVER_KILLER = ["Paula"];
export const HOST = "Alice";

export const BELL_PRESETS = [
  "🔔 Ruhe bitte – Alice hat das Wort!",
  "🍽️ Zu Tisch, bitte! Gleich geht’s weiter.",
  "🥂 Ein Toast auf August!",
  "🍰 Nachtisch-Alarm!",
  "⏳ Noch 5 Minuten, dann wird angeklagt!",
  "🕵️ Alle Handys runter – jetzt wird verhört!",
];

export const isHost = (name) => String(name || "").trim().toLowerCase() === HOST.toLowerCase();
