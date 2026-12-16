const prompts = [
  "Check investment agreement for guaranteed return clauses",
  "Does Section 4 violate FINRA 2210?",
  "Summarise our disclosure requirements",
];

export default function QuickPrompts({
  onPick,
}: {
  onPick: (text: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 px-4 pt-2">
      {prompts.map((p) => (
        <button
          key={p}
          onClick={() => onPick(p)}
          className="rounded-full border px-3 py-1 text-sm hover:bg-gray-100"
        >
          {p}
        </button>
      ))}
    </div>
  );
}
