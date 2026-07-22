export default function Marquee({
  items,
  variant = "dark",
}: {
  items: string[];
  variant?: "dark" | "light";
}) {
  const doubled = [...items, ...items];
  const bg = variant === "dark" ? "bg-ink" : "bg-bone";
  const text = variant === "dark" ? "text-bone/40" : "text-ink/40";
  const accent = variant === "dark" ? "text-amber" : "text-amber";

  return (
    <div className={`${bg} overflow-hidden py-6 border-y border-line`}>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={`font-display text-3xl md:text-4xl px-6 whitespace-nowrap ${text}`}
          >
            {item} <span className={accent}>&middot;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
