"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        I earned my degree in{" "}
        <span className="font-medium">Computer Science</span>, where I built a
        solid background in both hardware and software concepts. Over time, my
        interest in tackling practical challenges with code pushed me toward
        creating <span className="font-medium">full-stack web solutions</span>.{" "}
        <span className="italic">What excites me most about programming</span>{" "}
        is the problem-solving journey. I{" "}
        <span className="underline">truly enjoy</span> the satisfaction of
        arriving at the right solution after persistence and effort. My primary
        stack includes{" "}
        <span className="font-medium">
          React, Next.js, Node.js, Django, PostgreSQL, and MongoDB
        </span>
        . I’m consistently eager to explore emerging tools and frameworks. At
        the moment, I am seeking a{" "}
        <span className="font-medium">full-time opportunity</span> as a software
        developer.
      </p>

      <p>
        <span className="italic">Outside of coding</span>, I like spending time
        playing video games and watching films. I’m also passionate about{" "}
        <span className="font-medium">continuous learning</span>. Right now, I’m
        focusing on gaining deeper knowledge in{" "}
        <span className="font-medium">AI Agents</span>.
      </p>
    </motion.section>
  );
}
