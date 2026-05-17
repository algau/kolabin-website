export interface TeamMember {
  name: string;
  role: { id: string; en: string };
  bio: { id: string; en: string };
  initials: string;
}

export const team: TeamMember[] = [
  {
    name: "Aldrian Gautama",
    initials: "AG",
    role: { id: "Founder & CEO", en: "Founder & CEO" },
    bio: {
      id: "Membangun produk teknologi dan solusi AI untuk bisnis yang ingin tumbuh lebih cepat.",
      en: "Building technology products and AI solutions for businesses that want to grow faster.",
    },
  },
];
