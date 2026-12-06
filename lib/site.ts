export const profile = {
  name: "Christian Tabanao",
  mark: "TABS",
  callMe: "call me",
  role: "",
  location: "Cebu, PHL",
  introduction:
    "Constantly learning and improving my craft one step at a time. Passionate about technology, creativity, and building meaningful digital experiences.",
};

export const github = {
  username: "chanixx786",
};

export const currentlyBuilding = {
  label: "On my Desk:",
  before: "Currently building ",
  emphasis: "FOCUS",
  after: ", a productivity app for better studying.",
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    role: "Software Developer Intern",
    company: "SugboDoc",
    period: "Jan 2026 – May 2026",
    points: [
      "Managed tasks, sprints, and issues using Jira in an Agile workflow.",
      "Tested software features, identified bugs, and supported release quality.",
      "Gained hands-on knowledge of the SDLC, from requirements to maintenance, and connected Figma designs with Git and GitHub.",
    ],
  },
  {
    role: "Technical Training Instructor",
    company: "Barangay Connect Training Program",
    period: "Jan 2026 – May 2026",
    points: [
      "Helped deliver the BarangayConnect training program, introducing residents to digital tools.",
      "Guided users through barangay management system features and common tasks.",
      "Assisted in hands-on training to improve basic computer and system skills.",
    ],
  },
  {
    role: "Part Time Waiter",
    company: "Virtucio Catering Services",
    period: "On Call",
    points: [
      "Served food and beverages during catering events.",
      "Coordinated with team members to ensure smooth event operations.",
      "Maintained cleanliness and organization of dining areas.",
    ],
  },
];

export type HighlightItem = {
  value: string;
  href?: string;
};

export type Highlight = {
  label: string;
  items: HighlightItem[];
};

export const highlights: Highlight[] = [
  {
    label: "Certificates",
    items: [
      {
        value: "Networking Basic (Cisco NetAcad)",
        href: "/certificate/Networking%20Basic.pdf",
      },
      {
        value: "Certificate of Completion",
        href: "/certificate/Certificate%20of%20Completion.pdf",
      },
    ],
  },
  {
    label: "Hackathon",
    items: [{ value: "NASA SpaceApps Challenge 2024" }],
  },
];

export type Contact = {
  label: string;
  value: string;
  href: string;
};

export const contacts: Contact[] = [
  {
    label: "Email",
    value: "christabanao331@gmail.com",
    href: "mailto:christabanao331@gmail.com",
  },
  {
    label: "Github",
    value: github.username,
    href: `https://github.com/${github.username}`,
  },
  {
    label: "LinkedIn",
    value: "christian-tabanao",
    href: "https://www.linkedin.com/in/christian-tabanao",
  },
  {
    label: "X",
    value: "tabs_tabs04",
    href: "https://x.com/tabs_tabs04",
  },
];

export function formatAsOf(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Manila",
  }).formatToParts(date);

  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  const year = parts.find((part) => part.type === "year")?.value ?? "";

  return `${month}. ${day} ${year}`;
}

export function currentYear(date = new Date()) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    timeZone: "Asia/Manila",
  }).format(date);
}
