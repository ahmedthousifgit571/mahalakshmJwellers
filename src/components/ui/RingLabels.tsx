const LABELS = [
  { title: "The stone", text: "American diamond (CZ), cut to sparkle like the real thing" },
  { title: "Six claws", text: "Set by hand, then plated with the band so the colour matches" },
  { title: "The band", text: "Copper base, micro-plated in gold and sealed against tarnish" },
];

/** Labels for the exploded ring. Positioned every frame by <Ring/> (screen-projected). */
export default function RingLabels() {
  return (
    <div className="ring-labels" aria-hidden>
      {LABELS.map((l) => (
        <div key={l.title} className="ring-label">
          <span className="ring-label__line" />
          <span className="ring-label__text">
            <strong>{l.title}</strong>
            <span>{l.text}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
