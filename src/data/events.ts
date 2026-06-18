export type ClubEvent = {
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  skillLevel: string;
  description: string;
  image: {
    label: string;
    recommendedSize: string;
    aspectRatio: string;
    src?: string;
  };
  registrationLink?: string;
  status: "active" | "listed";
};

export const events: ClubEvent[] = [
  {
    title: "Weekly Chinese Chess Club Meeting",
    date: "Every Thursday on A Days",
    time: "During club meeting time",
    location: "Room 20",
    category: "Weekly meeting",
    skillLevel: "All levels",
    description:
      "Play casual games, learn Xiangqi fundamentals, ask questions, and meet other students interested in strategy and Chinese culture.",
    image: {
      label: "Weekly Meetings",
      recommendedSize: "1600 x 1000",
      aspectRatio: "8/5",
      src: "/images/gallery1.jpg"
    },
    status: "active"
  },
  {
    title: "Club Activities",
    date: "Shared through club announcements",
    time: "See club updates",
    location: "Westmont campus",
    category: "Social event",
    skillLevel: "All levels",
    description:
      "Club activities bring members together for casual games, cultural conversation, and community moments.",
    image: {
      label: "Club Activities",
      recommendedSize: "1600 x 1000",
      aspectRatio: "8/5",
      src: "/images/gallery2.jpg"
    },
    status: "listed"
  },
  {
    title: "Friendly Tournaments",
    date: "Scheduled by club announcement",
    time: "See event details",
    location: "Room 20 or posted location",
    category: "Tournament",
    skillLevel: "Beginner friendly",
    description:
      "Friendly tournament formats give members a low-pressure way to compete, practice, and learn from each game.",
    image: {
      label: "Friendly Tournaments",
      recommendedSize: "1600 x 1000",
      aspectRatio: "8/5",
      src: "/images/gallery4.jpg"
    },
    status: "listed"
  },
  {
    title: "Workshops and Lessons",
    date: "Shared during meetings",
    time: "Meeting time",
    location: "Room 20",
    category: "Beginner lesson",
    skillLevel: "New players",
    description:
      "Short lessons help new players learn piece movement, opening ideas, tactics, and practical board awareness.",
    image: {
      label: "Workshops and Lessons",
      recommendedSize: "1600 x 1000",
      aspectRatio: "8/5",
      src: "/images/gallery5.jpg"
    },
    status: "listed"
  }
];

export const eventCategories = [
  "Weekly meeting",
  "Beginner lesson",
  "Tournament",
  "Cultural event",
  "Social event"
];
