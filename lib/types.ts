export type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  attachments?: string[];
};

export type Thread = {
  id: string;
  title: string;
  messages: Message[];
  pinned?: boolean;
  createdAt?: number;
};


