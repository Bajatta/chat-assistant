"use client";
import { useState, ReactNode } from "react";
import { citations } from "@/lib/citations";

export default function CitationPill({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const c = citations[id];

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="mx-0.5 rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 hover:bg-blue-200"
      >
        {children}
      </button>
      {open && c && (
        <span className="absolute left-0 z-10 mt-1 block w-72 rounded border bg-white p-3 text-sm text-black shadow-lg">
          <span className="block font-semibold">{c.title}</span>
          <span className="mt-1 block italic text-gray-700">“{c.excerpt}”</span>
          <span className="mt-2 block text-xs text-gray-500">
            Source: {c.document}
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-2 text-xs text-blue-600 underline"
          >
            Close
          </button>
        </span>
      )}
    </span>
  );
}
