"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function About() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
    >
      <motion.div
        style={{ opacity }}
        className="container mx-auto px-6 md:px-12"
      >
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
          {/* LEFT IMAGE */}
          <motion.div
            style={{ y: y1 }}
            className="w-full lg:w-1/2 flex justify-center relative"
          >
            {/* glow */}
            <div className="absolute w-[100%] h-[100%] bg-gradient-to-tr from-primary/20 via-purple-500/20 to-blue-500/20 rounded-full blur-[110px] opacity-60" />

            {/* IMAGE WRAPPER (FIXED SIZE CONTROL) */}
            <div className="relative z-10 w-[280px] sm:w-[320px] md:w-[360px] lg:w-[380px] aspect-[3/4]">
              <motion.img
                src="/Formal_image.png"
                alt="Profile"
                className="w-full h-full object-cover rounded-3xl shadow-2xl border border-white/10"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-8">
            {/* Heading */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                About <span className="text-gradient">Me</span>
              </h2>

              <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
            </div>

            {/* DESCRIPTION */}
            <p className="text-lg text-foreground/70 leading-relaxed font-light">
              I am a passionate <strong>Full Stack Web Developer</strong>{" "}
              focused on building
              <strong>
                {" "}
                performant, accessible, and visually appealing
              </strong>{" "}
              web applications. I specialize in{" "}
              <strong>bridging design and engineering</strong> through
              <strong> clean, efficient code</strong> and{" "}
              <strong>robust system architecture</strong>.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed font-light">
              Alongside development, I explore{" "}
              <strong>Artificial Intelligence</strong> and
              <strong> AI-powered applications</strong>, working with{" "}
              <strong>AI APIs</strong> and
              <strong> prompt engineering</strong> to build smarter digital
              experiences. My goal is to create{" "}
              <strong>future-ready products</strong> that combine design,
              engineering, and AI seamlessly.
            </p>

            {/* STATS */}
            {/* STATS */}
            {/* STATS */}
            <div className="flex flex-nowrap gap-2 pt-4 overflow-x-auto sm:overflow-visible">
              <div className="px-2 py-1.5 sm:px-5 sm:py-3 rounded-full glass-card border border-white/10 text-[11px] sm:text-sm text-foreground/80 whitespace-nowrap shrink-0">
                3 Years Exp
              </div>

              <div className="px-2 py-1.5 sm:px-5 sm:py-3 rounded-full glass-card border border-white/10 text-[11px] sm:text-sm text-foreground/80 whitespace-nowrap shrink-0">
                MERN Dev
              </div>

              <div className="px-2 py-1.5 sm:px-5 sm:py-3 rounded-full glass-card border border-white/10 text-[11px] sm:text-sm text-foreground/80 whitespace-nowrap shrink-0">
                Problem Solver
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
