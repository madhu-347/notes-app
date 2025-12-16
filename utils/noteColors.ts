export const NOTE_COLORS = [
  "bg-amber-400",
  "bg-orange-400",
  "bg-lime-400",
  "bg-emerald-400",
  "bg-sky-400",
  "bg-indigo-400",
  "bg-violet-400",
  "bg-rose-400",
];

export function getRandomNoteColor() {
  return NOTE_COLORS[
    Math.floor(Math.random() * NOTE_COLORS.length)
  ];
}
