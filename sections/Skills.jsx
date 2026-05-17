"use client";

import {
  LayoutTemplate,
  Server,
  Wrench,
  Layers,
  Palette,
  Shield,
  Component,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiGithub,
  SiPostman,
  SiFigma,
  SiFirebase,
  SiVercel,
  SiNetlify,
} from "react-icons/si";
import { FaGitAlt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const skillCategories = [
  {
    title: "Frontend",
    icon: <LayoutTemplate className="w-6 h-6" />,
    skills: [
      { name: "HTML", icon: <SiHtml5 className="w-5 h-5 text-[#E34F26]" /> },
      { name: "CSS", icon: <SiCss className="w-5 h-5 text-[#1572B6]" /> },
      { name: "Tailwind", icon: <SiTailwindcss className="w-5 h-5 text-[#06B6D4]" /> },
      { name: "JS", icon: <SiJavascript className="w-5 h-5 text-[#F7DF1E]" /> },
      { name: "React", icon: <SiReact className="w-5 h-5 text-[#61DAFB]" /> },
      { name: "Next", icon: <SiNextdotjs className="w-5 h-5 text-foreground" /> },
    ],
  },
  {
    title: "Backend",
    icon: <Server className="w-6 h-6" />,
    skills: [
      { name: "Node", icon: <SiNodedotjs className="w-5 h-5 text-[#339933]" /> },
      { name: "Express", icon: <SiNodedotjs className="w-5 h-5 text-foreground" /> },
      { name: "MongoDB", icon: <SiMongodb className="w-5 h-5 text-[#47A248]" /> },
      { name: "MySQL", icon: <SiMysql className="w-5 h-5 text-[#4479A1]" /> },
    ],
  },
  {
    title: "Tools",
    icon: <Wrench className="w-6 h-6" />,
    skills: [
      { name: "Git", icon: <FaGitAlt className="w-5 h-5 text-[#F05032]" /> },
      { name: "GitHub", icon: <SiGithub className="w-5 h-5 text-foreground" /> },
      { name: "VSCode", icon: <VscVscode className="w-5 h-5 text-[#007ACC]" /> },
      { name: "Postman", icon: <SiPostman className="w-5 h-5 text-[#FF6C37]" /> },
      { name: "Figma", icon: <SiFigma className="w-5 h-5 text-[#F24E1E]" /> },
      { name: "Firebase", icon: <SiFirebase className="w-5 h-5 text-[#FFCA28]" /> },
      { name: "Shadcn", icon: <Layers className="w-5 h-5 text-foreground" /> },
      { name: "DaisyUI", icon: <Palette className="w-5 h-5 text-[#5A0EF8]" /> },
      { name: "HeroUI", icon: <Component className="w-5 h-5 text-[#006FEE]" /> },
      { name: "BetterAuth", icon: <Shield className="w-5 h-5 text-[#10B981]" /> },
      { name: "Vercel", icon: <SiVercel className="w-5 h-5 text-foreground" /> },
      { name: "Netlify", icon: <SiNetlify className="w-5 h-5 text-[#00C7B7]" /> },
    ],
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            <span className="relative inline-block">
              Tech
              <span className="absolute left-0 -bottom-3 h-1 w-full bg-gradient-to-r from-primary to-transparent rounded-full" />
            </span>{" "}
            <span className="text-gradient">Stack</span>
          </h2>

          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            The technologies and tools I use to build robust and scalable applications.
          </p>
        </div>

        {/* GRID */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className="relative group"
            >
              {/* Glow */}
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition" />

              {/* CARD */}
              <div className="relative glass-card p-5 rounded-2xl h-full flex flex-col">

                {/* Header */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition">
                  {category.icon}
                </div>

                <h3 className="text-xl font-bold mb-4">
                  {category.title}
                </h3>

                {/* SKILLS GRID */}
                <div className="grid grid-cols-3 gap-2 mt-auto">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-lg bg-background/50 border border-border/50 text-foreground/80 hover:text-primary hover:border-primary/50 transition-all cursor-default min-h-[70px]"
                    >
                      {skill.icon}
                      <span className="text-[10px] text-center">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}