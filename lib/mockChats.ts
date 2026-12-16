
import { Message } from "./types";

export const mockMessages: Message[] = [
  { id: "1", role: "user", text: "What does FINRA Rule 2210 cover?" },
  {
    id: "2",
    role: "assistant",
    text: "FINRA Rule 2210 covers communications with the public, such as ads and sales material.",
  },
];

export const mockReply = `Under [FINRA Rule 2210 § 1](#cite-finra-2210-1), communications with the public must be:

- Fair and balanced
- Not misleading
- Free of guaranteed returns, see [FINRA Rule 2210 § 4](#cite-finra-2210-4)

| Check | Status |
|---|---|
| Fair and balanced | Required |
| Guaranteed returns | Not allowed |

Always check your wording against the rule.`;

