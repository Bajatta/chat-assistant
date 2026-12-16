export type Citation = {
  title: string;
  excerpt: string;
  document: string;
};

export const citations: Record<string, Citation> = {
  "finra-2210-1": {
    title: "FINRA Rule 2210 § 1",
    excerpt: "Public communications must be fair, balanced and not misleading.",
    document: "FINRA Rule 2210 (mock excerpt)",
  },
  "finra-2210-4": {
    title: "FINRA Rule 2210 § 4",
    excerpt: "Communications may not promise or imply guaranteed investment results.",
    document: "FINRA Rule 2210 (mock excerpt)",
  },
};

