export type Recap = {
  date: string;
  title: string;
  summary: string;
  lessonTopic?: string;
  highlights?: string[];
  announcements?: string[];
  relatedLinks?: { label: string; href: string }[];
  images?: string[];
};

export const recaps: Recap[] = [];
