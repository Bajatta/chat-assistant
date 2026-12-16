import { Thread } from "@/lib/types";

type Props = {
  threads: Thread[];
  activeId: string;
  onSelect: (id: string) => void;
  onNew: () => void;
};

export default function Sidebar({ threads, activeId, onSelect, onNew }: Props) {
  return (
    <aside className="w-64 bg-gray-900 p-4 text-white">
      <button onClick={onNew} className="mb-4 w-full rounded bg-blue-600 p-2">
        + New chat
      </button>
      <p className="text-sm text-gray-400">Today</p>
      <ul className="mt-2 space-y-1">
        {threads.map((t) => (
          <li key={t.id}>
            <button
              onClick={() => onSelect(t.id)}
              className={`w-full rounded p-2 text-left hover:bg-gray-800 ${
                t.id === activeId ? "bg-gray-800" : ""
              }`}
            >
              {t.title}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
