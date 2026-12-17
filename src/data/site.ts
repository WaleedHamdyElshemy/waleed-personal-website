export const profile = {
  name: "Waleed Elshemy",
  location: "Cairo, Egypt",
  email: "waleed.h.elshemy@gmail.com",
  linkedin: "https://www.linkedin.com/in/waleed-elshemy-a88229a1",
  mbdmind: "https://mbdmind.com",
  description:
    "Engineering leader and technology entrepreneur working across automotive embedded systems, electric mobility and space technology.",
};

export const focus = [
  { title: "Space technology", detail: "AQMAAR · Co-founder and CTO" },
  { title: "Automotive software", detail: "Powertrains, inverters, and model-based development" },
  { title: "Electric mobility", detail: "EV powertrain product work" },
  { title: "Tools", detail: "MBDmind · model-based development" },
];

export const roles = [
  {
    when: "Feb 2025 – present",
    org: "AQMAAR",
    title: "Co-founder and CTO",
    detail: "Space technology venture in Cairo, focused on satellite systems.",
  },
  {
    when: "Apr 2024 – Jan 2025",
    org: "EVRaid",
    title: "EV-Powertrain Product Manager",
    detail: "Roadmap and software architecture for an EV powertrain platform.",
  },
  {
    when: "Jul 2021 – Apr 2024",
    org: "Appraid-Tech",
    title: "MBD Technical Leader",
    detail: "Powertrain software for production programs, including ISO 26262 and ASPICE process work.",
  },
  {
    when: "Nov 2018 – Jul 2021",
    org: "Valeo",
    title: "Model Based Engineer",
    detail: "Production models for inverters and onboard chargers, and checks that replaced manual review.",
  },
];

export const ventures = [
  {
    name: "AQMAAR",
    category: "Space",
    role: "Co-founder and CTO",
    text: "A space technology company. Satellite systems, built from Cairo.",
    image: "/images/venture-aqmaar.jpg",
    alt: "A satellite above city lights on Earth's night side",
    href: "",
  },
  {
    name: "MBDmind",
    category: "Tools",
    role: "Founder",
    text: "A tool for model-based development.",
    image: "/images/venture-mbdmind.jpg",
    alt: "A model diagram of connected blocks on a dark screen",
    href: "https://mbdmind.com",
  },
  {
    name: "Rubban",
    category: "Automotive",
    role: "Founder",
    text: "Early-stage work on model-based development, EV systems, and power electronics.",
    image: "/images/venture-rubban.jpg",
    alt: "A power electronics module with copper busbars",
    href: "",
  },
  {
    name: "CourseVox",
    category: "Education",
    role: "Founder",
    text: "An earlier platform for technical learning.",
    image: "/images/venture-coursevox.jpg",
    alt: "A laptop showing a lesson path beside a closed notebook",
    href: "",
  },
];

export const courses = [
  {
    title: "Model Based Development (MBD) for Automotive using Simulink",
    tagline: "To be a Model Based Design Engineer",
    level: "Foundations",
    rating: 4.3,
    ratings: "2,790",
    students: "11,337",
    updated: "Mar 2023",
    image: "/images/venture-mbdmind.jpg",
    alt: "A model diagram of connected blocks on a dark screen",
    href: "https://www.udemy.com/course/model-based-development-mbd-for-automotive-using-simulink/?referralCode=835BD649BC8BDEF562D1",
  },
  {
    title: "Model Based Development (MBD) using Simulink Stateflow",
    tagline: "To be an expert Model Based Design Engineer",
    level: "Advanced",
    rating: 4.4,
    ratings: "60",
    students: "660",
    updated: "Jul 2025",
    image: "/images/cover-engineering.jpg",
    alt: "A block diagram on a laptop beside a schematic",
    href: "https://www.udemy.com/course/model-based-development-mbd-using-stateflow/?referralCode=7DE010AAED4A9D252742",
  },
];

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
