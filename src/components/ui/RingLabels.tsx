const LABELS = [
  { title: "The diamond", text: "0.50 carat round brilliant, VVS1, with a grading report" },
  { title: "Six claws", text: "Set by hand, one at a time, so the stone sits level" },
  { title: "The band", text: "18K gold, rounded inside for comfort, hallmarked with its HUID" },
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
