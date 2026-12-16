"use client";
import { useRef, useState } from "react";

export default function PromptInput({
  onSend,
}: {
  onSend: (text: string, files: string[]) => void;
}) {
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list)]);
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function submit() {
    if (!text.trim()) return;
    onSend(text.trim(), files.map((f) => f.name));
    setText("");
    setFiles([]);
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        addFiles(e.dataTransfer.files);
      }}
      className={`border-t p-4 ${dragging ? "bg-blue-50" : ""}`}
    >
      {files.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {files.map((f, i) => (
            <span
              key={f.name + i}
              className="flex items-center gap-1 rounded-full bg-gray-200 px-3 py-1 text-sm text-black"
            >
              📎 {f.name}
              <button
                type="button"
                onClick={() => removeFile(i)}
                className="ml-1 text-gray-500 hover:text-black"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <input
          ref={fileRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="rounded border px-3 text-black hover:bg-gray-100"
        >
          📎
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Ask a compliance question..."
          className="flex-1 rounded border bg-white p-2 text-black"
        />
        <button onClick={submit} className="rounded bg-blue-600 px-4 text-white">
          Send
        </button>
      </div>
    </div>
  );
}
