type HeroBulletListProps = {
  items: string | readonly string[];
  className?: string;
};

function splitSentences(text: string): string[] {
  const marker = "__HERO_DOT__";
  const protectedText = text.replace(
    /\b(?:[A-Za-z]\.){2,}|\b(?:Dr|Mr|Mrs|Ms|Prof)\./g,
    (abbreviation) => abbreviation.replace(/\./g, marker)
  );

  return protectedText
    .split(/(?<=[.!?])\s+/)
    .map((item) => item.split(marker).join("."))
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function HeroBulletList({
  items,
  className = "",
}: HeroBulletListProps) {
  const bulletItems = (typeof items === "string" ? splitSentences(items) : items)
    .map((item) => item.trim())
    .filter(Boolean);

  if (bulletItems.length === 0) return null;

  return (
    <ul className={`space-y-2 text-left ${className}`}>
      {bulletItems.map((item, index) => (
        <li key={`${index}-${item}`} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-[0.58em] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-80"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
