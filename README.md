# Compliance Chat Assistant

A real-time chat interface with a simulated AI compliance assistant, built for the Frontend Engineering Platform brief (Task 2). All data is mocked, so no backend or API keys are needed.

## Tech stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- react-markdown and remark-gfm for formatted replies

## Features

- **Thread sidebar:** create new chats, switch between them, and group them by date (Today, Yesterday, Previous 7 Days). Pin, rename and delete threads.
- **Saved state:** chats are stored in the browser's `localStorage`, so they survive a reload.
- **Streaming replies:** the assistant's reply types out gradually, simulating a live response.
- **Rich Markdown:** replies support bold text, bullet lists and tables.
- **Citation pills:** clickable source tags in replies that open a popover with the excerpt and source.
- **Attachments:** attach files with a button or drag and drop, shown as chips in the prompt box and on sent messages.
- **Quick prompts:** suggested prompt chips above the input.
- **In-chat search:** highlight matching messages and jump between them with the arrow buttons or Enter.
- **Message actions:** Copy, Regenerate, thumbs up and down, and Edit and resend your own messages.

## Run it locally

You need Node.js (LTS version).

```bash
git clone https://github.com/Bajatta/chat-assistant.git
cd chat-assistant
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  page.tsx                 Main page: state, sending, streaming, search
components/chat/
  Sidebar.tsx              Thread list and thread actions
  MessageFeed.tsx          Message bubbles, Markdown, message actions
  CitationPill.tsx         Citation pill and popover
  PromptInput.tsx          Text box, attachments, drag and drop
  QuickPrompts.tsx         Suggested prompt chips
lib/
  types.ts                 Message and Thread types
  mockChats.ts             Mock messages and the simulated reply
  citations.ts             Mock citation sources
```

## Design notes

- **State:** React `useState` holds the threads, and a `useEffect` saves them to `localStorage` on every change.
- **Streaming:** a timer adds a few characters of the mock reply at a time.
- **Citations:** the reply text contains links like `#cite-finra-2210-4`. The Markdown renderer turns these into pills and looks up their details in `citations.ts`.
- **Attachments:** only file names are kept. Nothing is uploaded.

## Known limitations

- Replies are mocked and always return the same text. There is no real AI or backend.
- Code blocks in replies have no copy button yet.
- Thumbs up and down votes are not saved after a reload.
- The citation excerpts are placeholder text, not real rule wording.
