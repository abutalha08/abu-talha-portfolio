"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const projects = [
  {
    title: "SunCart – Summer Essentials Store",
    description:
      "A high-performance modern eCommerce platform built with Next.js, secure auth, smart filtering and clean UI.",
    tech: ["Next.js", "BetterAuth", "MongoDB", "Tailwind CSS"],
    image: "/projects/sun-cart-homepage.png",
    github: "https://github.com/abutalha08/sun-cart-a08",
    live: "https://sun-cart-a08.vercel.app/",
  },
  {
    title: "KeenKeeper",
    description:
      "KeenKeeper is a relationship management app that helps you maintain meaningful connections by tracking interactions, setting engagement goals, and reminding you to stay in touch with important people.",
    tech: ["React", "ES6+", "Recharts", "Tailwind CSS", "DaisyUI"],
    image: "/projects/keenKeeper-homepage.png",
    github: "https://github.com/abutalha08/keen-keeper-A07",
    live: "https://keen-keeper-a7-project-ph.netlify.app/",
  },
  {
    title: "DigiTools Platform",
    description:
      "A modern digital marketplace where users can explore, manage, and purchase high-quality digital tools with a seamless experience.",
    tech: ["React", "ES6+","Tailwind CSS", "DaisyUI"],
    image: "/projects/digitools-platform.png",
    github: "https://github.com/abutalha08/digi-tools-platform-A06",
    live: "https://digi-tools-platform-a6-ph.netlify.app/",
  },
];

function ProjectCard({ project }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="relative group rounded-3xl glass-card p-6 overflow-hidden border border-border/40"
    >
      {/* glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(139, 92, 246, 0.15),
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10 flex flex-col h-full gap-4">

        {/* IMAGE */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-border/40">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* TITLE (OUTSIDE IMAGE) */}
        <h3 className="text-xl md:text-2xl font-bold text-foreground">
          {project.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-sm text-foreground/70 leading-relaxed">
          {project.description}
        </p>

        {/* TECH */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[11px] px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {t}
            </span>
          ))}
        </div>

        {/* BUTTONS CENTERED */}
      <div className="flex items-center gap-4 mt-auto">

  {/* CODE BUTTON */}
  <Button
    variant="outline"
    size="sm"
    asChild
    className="glass gap-2 interactive flex-1 hover:border-primary/50 transition-colors"
  >
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2"
    >
      <Code2 className="w-4 h-4" />
      Code
    </a>
  </Button>

  {/* LIVE BUTTON */}
  <Button
    size="sm"
    asChild
    className="interactive flex-1 relative group/btn overflow-hidden"
  >
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 relative"
    >
      <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />

      <ExternalLink className="w-4 h-4 relative z-10" />
      <span className="relative z-10">Live Demo</span>
    </a>
  </Button>

</div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="container mx-auto px-6 md:px-12">

        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured{" "}
            <span className="text-gradient">Projects</span>
          </h2>

          <p className="text-foreground/60 mt-4 max-w-2xl mx-auto">
            A selection of my recent full-stack work and experiments.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}