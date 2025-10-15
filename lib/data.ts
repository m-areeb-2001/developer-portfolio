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
    title: "Software Engineer (Remote)",
    company: "Rehani Soko",
    link: "https://rehanisoko.com/",
    location: "Washington D.C, USA",
    description:
      "I am currently working as a Software Engineer developing a cutting-edge real estate platform using Vue.js and Django REST Framework. I focus on building seamless user flows, optimizing performance, and ensuring robust API integration to deliver an intuitive, high-performance experience transforming Africa’s property market.",
    icon: React.createElement(CgWorkAlt),
    date: "02/2023 - Present",
  },
  {
    title: "Software Engineer",
    company: "Algorithm Consulting PVT",
    link: "https://www.algorithm.com.pk/",
    location: "Karachi, Pakistan",
    description:
      "Developed and maintained a dynamic ASP.NET application, enhancing features, fixing issues, and optimizing performance in collaboration with senior developers. Contributed to scalable backend services and responsive frontend interfaces.",
    icon: React.createElement(CgWorkAlt),
    date: "05/2024 - 10/2024",
  },
  {
    title: "Machine Learning Engineer (Remote)",
    company: "Crosswing Inc.",
    link: "https://crosswing.com/",
    location: "Ontario, Canada",
    description:
      "Worked on demand forecasting by designing and implementing machine learning models using BlockRNN, CatBoost, and XGBoost to predict customer needs accurately. Improved inventory planning and resource allocation through data-driven insights and enhanced forecasting precision.",
    icon: React.createElement(CgWorkAlt),
    date: "02/2023 - 04/2024",
  },

  {
    title: "Software Engineer (Remote)",
    company: "My AskAI",
    link: "https://www.myaskai.com/",
    location: "London, England",
    description:
      "I worked on the frontend development using ReactJS, focusing on integrating and consuming APIs. My main responsibility was to build a responsive and user-friendly interface for seamless interaction with the backend services.",
    icon: React.createElement(CgWorkAlt),
    date: "09/2022 - 01/2023",
  },

  {
    title: "Software Engineer (Remote)",
    company: "Profecia Links",
    link: "https://profecialinks.com/",
    location: "Deira, Dubai",
    description:
      "Worked at a Dubai-based software house on Import.io, a large-scale web data extraction platform. Initially handled client support tickets for existing extractors, then advanced to the DLVR team, creating new custom extractors from scratch for clients.",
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
