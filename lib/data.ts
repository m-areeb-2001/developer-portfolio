import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/rehani.png";
import rmtdevImg from "@/public/lovum.png";
import wordanalyticsImg from "@/public/daimond.png";
import anfleathersImg from "@/public/anf.png";
import eduessentialsImg from "@/public/eduessentials.png";
import myaskaiImg from "@/public/askai.png";
import agentarcImg from "@/public/agentarc.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Full Stack Developer (Remote)",
    company: "Rehani Soko",
    link: "https://rehanisoko.com/",
    location: "Washington, DC",
    description:
      "I worked as a full-stack developer for 2 years on RehaniSoko, a platform that simplifies real estate financing by connecting buyers, banks, and agents — streamlining mortgages and property discovery.",
    icon: React.createElement(CgWorkAlt),
    date: "02/2023 - Present",
  },
  {
    title: "Software Engineer",
    company: "Algorithm Consulting PVT",
    link: "https://www.algorithm.com.pk/",
    location: "Karachi, Pakistan",
    description:
      "I worked as a Software Engineer for 6 months on Algorithm Consulting PVT, a company that provides have its own product about Wind Mill Monitoring System.",
    icon: React.createElement(CgWorkAlt),
    date: "05/2024 - 10/2024",
  },
  {
    title: "Full Stack Developer (Remote)",
    company: "Monarca Jewels",
    link: "https://www.monarcajewels.com/",
    location: "Ontario, Canada (Remote)",
    description:
      "I worked as part of Monarca Jewels’ in-house tech team, where I built the company website using the MERN stack. The store leverages Demand Forecasting and AI-powered chatbots to enhance customer engagement, and this role marked the start of my web development journey.",
    icon: React.createElement(CgWorkAlt),
    date: "09/2022 - 01/2023",
  },

  {
    title: "Software Engineer (Remote)",
    company: "Profecia Links",
    link: "https://profecialinks.com/",
    location: "Deria, Dubai",
    description:
      "•Based in Dubai, the software house's project, Import.io, specializes in large-scale web data extraction. This organization is adept at harvesting and processing web information efficiently. I have contributed to this project by working on it.",
    icon: React.createElement(CgWorkAlt),
    date: "04/2021 - 08/2022",
  },
] as const;

export const projectsData = [
  {
    title: "Rehani Soko",
    description:
      "Worked as a full-stack developer for 2 years on RehaniSoko, a platform that simplifies real estate financing by connecting buyers, banks, and agents — streamlining mortgages and property discovery.",
    tags: ["Vue", "Nuxt", "PostgreSQL", "Django", "Tailwind"],
    imageUrl: corpcommentImg,
    link: "https://rehanisoko.com/",
  },
  {
    title: "Home Daimond",
    description:
      "Worked for 3 months on Diamond Home Protection, a platform providing affordable home warranty plans that help homeowners manage unexpected repair costs for appliances and major systems with confidence.",
    tags: ["React", "Flask", "SQL"],
    imageUrl: wordanalyticsImg,
    link: "https://diamondhomeprotection.com/",
  },
  {
    title: "Anf Leathers",
    description:
      "Worked for 3 months on Anf Leathers, an e-commerce platform specializing in premium leather products, offering handcrafted quality and timeless style for modern consumers.",
    tags: ["React", "Flask", "SQL"],
    imageUrl: anfleathersImg,
    link: "https://anfleathers.com/",
  },
  {
    title: "Edu Essentials",
    description:
      "Worked for 6 months on Edu Essentials, an educational platform providing curated resources, tools, and materials to support students and educators in achieving effective and engaging learning experiences.",
    tags: ["NextJS", "Django", "PostgreSQL"],
    imageUrl: eduessentialsImg,
    link: "https://edu-essentials.vercel.app/home",
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Nuxt",
  "Tailwind",
  "MongoDB",
  "Redux",
  "Express",
  "NestJS",
  "PostgreSQL",
  "Python",
  "Django",
  "FastAPI",
] as const;
