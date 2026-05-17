"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

import { ArrowRight, Download, Code2, Database, Layout } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Typewriter } from "@/components/Typewriter";
import Link from "next/link";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 50,
      damping: 10,
    },
  },
};

export function Hero() {
  const bgRef = useRef(null);

  useEffect(() => {
    // ✅ PAGE LOAD / REFRESH E TOP THEKE START
    if (window.location.hash) {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }

    window.scrollTo(0, 0);

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;

      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to(bgRef.current, {
        x,
        y,
        ease: "power2.out",
        duration: 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // ✅ FIXED VIEW WORK SCROLL
  const handleScrollToProjects = (e) => {
    e.preventDefault();

    const projectsSection = document.getElementById("projects");

    if (projectsSection) {
      const navbarOffset = 80;

      const sectionTop =
        projectsSection.getBoundingClientRect().top + window.pageYOffset;

      window.scrollTo({
        top: sectionTop - navbarOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-visible pt-24"
    >
      {/* BACKGROUND GLOW */}
      <div
        ref={bgRef}
        className="absolute inset-[-10%] z-0 opacity-40 dark:opacity-30 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary/30 rounded-full blur-[140px]" />

        <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-violet-500/20 rounded-full blur-[140px]" />

        <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-fuchsia-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <span className="inline-block py-1.5 px-4 rounded-full glass text-sm font-medium text-primary border border-primary/20">
                Available for new opportunities
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-bold leading-[1.1]"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient">Md. Abu Talha Taufique</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.h2
              variants={fadeUp}
              className="text-2xl md:text-3xl text-foreground/80 font-medium min-h-[50px] flex items-center"
            >
              <Typewriter
                texts={[
                  "MERN Stack Developer",
                  "Full Stack Engineer",
                  "UI/UX Enthusiast",
                  "Frontend Focused Developer",
                ]}
              />
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="text-lg text-foreground/60 max-w-xl leading-relaxed"
            >
              I am a Full Stack (MERN) Developer building scalable,
              high-performance web applications using modern technologies with
              clean architecture and a strong focus on seamless user experience.
            </motion.p>

            {/* CTA */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-5 mt-4">
              {/* VIEW WORK */}
              <div className="relative group inline-block">
                <div className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-primary via-violet-500 to-fuchsia-500 opacity-0 blur-xl group-hover:opacity-70 transition duration-500" />

                <Button
                  size="lg"
                  className="relative rounded-full px-8 text-base hover:scale-105 transition-all duration-300"
                  asChild
                >
                  <Link
                    href="/"
                    onClick={handleScrollToProjects}
                    className="flex items-center justify-center gap-2"
                  >
                    <span>View Work</span>

                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>

              {/* DOWNLOAD CV */}
              <div className="relative group inline-block">
                <div className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-primary/70 via-violet-500/60 to-fuchsia-500/60 opacity-0 blur-xl group-hover:opacity-70 transition duration-500" />

                <a
                  href="/resume.pdf"
                  download="Md_Abu_Talha_Taufique_CV.pdf"
                  className={`relative ${buttonVariants({
                    variant: "outline",
                    size: "lg",
                  })} rounded-full px-8 text-base gap-2 glass hover:scale-105 transition-all duration-300`}
                >
                  Download CV
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* SOCIAL */}
            {/* SOCIAL */}
            <motion.div variants={fadeUp} className="flex gap-4 mt-6 z-20 relative">

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/md-abu-talha-taufique/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer relative z-30"
  >
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/abutalha08"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer relative z-30"
  >
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M12 0C5.37 0 0 5.37 0 12C0 17.3 3.44 21.8 8.2 23.39C8.8 23.5 9 23.13 9 22.77V20.8C5.66 21.53 4.97 19.34 4.97 19.34C4.42 17.95 3.63 17.58 3.63 17.58C2.55 16.84 3.71 16.86 3.71 16.86C4.91 16.95 5.54 18.1 5.54 18.1C6.61 19.94 8.35 19.4 9.04 19.1C9.15 18.33 9.46 17.8 9.81 17.49C7.15 17.19 4.34 16.16 4.34 11.56C4.34 10.25 4.81 9.18 5.58 8.34C5.45 8.03 5.04 6.81 5.7 5.16C5.7 5.16 6.71 4.84 9 6.39C9.96 6.12 10.98 5.99 12 5.99C13.02 5.99 14.04 6.12 15 6.39C17.29 4.84 18.3 5.16 18.3 5.16C18.96 6.81 18.55 8.03 18.42 8.34C19.19 9.18 19.66 10.25 19.66 11.56C19.66 16.17 16.85 17.18 14.18 17.48C14.62 17.86 15 18.61 15 19.76V22.77C15 23.13 15.2 23.51 15.8 23.39C20.56 21.8 24 17.3 24 12C24 5.37 18.63 0 12 0Z" />
    </svg>
  </a>

  {/* Facebook */}
  <a
    href="https://www.facebook.com/share/1LciKeQCMj/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer relative z-30"
  >
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" />
    </svg>
  </a>

</motion.div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative flex items-center justify-center lg:justify-end w-full"
          >
            {/* CARDS */}
            <div className="relative z-10 grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-5 w-full max-w-[650px] lg:max-w-[320px] px-2 sm:px-0 lg:pr-24">
              {/* Card 1 */}
              <motion.div className="group glass rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-6 w-full">
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary/15 flex items-center justify-center text-primary">
                    <Layout className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-3xl font-bold">15+</h3>

                    <p className="text-[10px] sm:text-sm text-foreground/60 uppercase">
                      Projects
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div className="group glass rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-6 w-full">
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-violet-500/15 flex items-center justify-center text-violet-400">
                    <Code2 className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-3xl font-bold">10+</h3>

                    <p className="text-[10px] sm:text-sm text-foreground/60 uppercase">
                      Tools
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 3 */}
              <motion.div className="group glass rounded-2xl sm:rounded-3xl border border-white/10 p-3 sm:p-6 w-full">
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-fuchsia-500/15 flex items-center justify-center text-fuchsia-400">
                    <Database className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold">Learning</h3>

                    <p className="text-[10px] sm:text-sm text-foreground/60 uppercase">
                      Continuous
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* SCROLL INDICATOR */}
            <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20">
              <div className="relative h-28 w-[2px] bg-white/10 overflow-hidden rounded-full">
                <motion.div
                  animate={{ top: ["-40%", "100%"] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.4,
                    ease: "linear",
                  }}
                  className="absolute left-0 w-full h-10 bg-gradient-to-b from-transparent via-primary to-transparent rounded-full"
                />

                <motion.div
                  animate={{ top: ["0%", "100%"] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.4,
                    ease: "linear",
                  }}
                  className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_20px_rgba(139,92,246,0.9)]"
                />
              </div>

              <span className="writing-mode-vertical text-[11px] tracking-[0.35em] text-foreground/50 uppercase">
                Scroll To Explore
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
