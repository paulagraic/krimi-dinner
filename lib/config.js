// Gästeliste & Gastgeberin. Hier ändern, falls jemand dazukommt oder absagt.
export const PLAYERS = ["Alice", "Selma", "Tim", "Laura", "Paula", "Dominik", "Lorenzo"];
export const HOST = "Alice";
export const DEFAULT_COUNT = PLAYERS.length >= 8 ? 8 : 7;

export const BELL_PRESETS = [
  "🔔 Ruhe bitte – Alice hat das Wort!",
  "🧀 Pfännchen raus! Gleich geht’s weiter.",
  "🥂 Ein Toast auf Leopold!",
  "🍰 Tiramisu-Alarm!",
  "⏳ Noch 5 Minuten, dann wird angeklagt!",
  "🕵️ Alle Handys runter – jetzt wird verhört!",
];

export const isHost = (name) => String(name || "").trim().toLowerCase() === HOST.toLowerCase();
