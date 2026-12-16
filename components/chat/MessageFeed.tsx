import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Message } from "@/lib/types";

export default function MessageFeed({ messages }: { messages: Message[] }) {
  return (
    <div className="space-y-4">
      {messages.map((m) =>
        m.role === "user" ? (
          <div
            key={m.id}
            className="ml-auto max-w-md rounded bg-blue-600 p-3 text-white"
          >
            {m.text}
          </div>
        ) : (
          <div
            key={m.id}
            className="mr-auto max-w-md rounded bg-gray-200 p-3 text-black [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_p]:my-2 [&_table]:my-2 [&_table]:border [&_th]:border [&_th]:p-2 [&_td]:border [&_td]:p-2"
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text}</ReactMarkdown>
          </div>
        )
      )}
    </div>
  );
}
