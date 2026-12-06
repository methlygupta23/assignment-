export function HairlineGrid() {
  const horizontals = Array.from({ length: 8 }, (_, i) => `${(i + 1) * 12.5}%`);
  const verticals = Array.from({ length: 12 }, (_, i) => `${(i + 1) * 8.33}%`);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none opacity-30"
    >
      {horizontals.map((top) => (
        <div
          key={`h-${top}`}
          className="absolute left-0 right-0 h-px bg-foreground/10"
          style={{ top }}
        />
      ))}
      {verticals.map((left) => (
        <div
          key={`v-${left}`}
          className="absolute top-0 bottom-0 w-px bg-foreground/10"
          style={{ left }}
        />
      ))}
    </div>
  );
}
