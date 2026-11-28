"use client";

import { motion } from "motion/react";
import TypingWords from "@/components/landing/TypingWords";
import AtlasScene from "@/components/atlas/AtlasScene";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="hero cinematic-hero" id="about">
      <AtlasScene />

<div
  className="hero-overlay"
  aria-hidden="true"
/>
      <motion.div
        className="hero-content"
        initial="hidden"
        animate="visible"
        transition={{
          staggerChildren: 0.16,
          delayChildren: 0.2,
        }}
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1100px",
        }}
      >
        <motion.div
          className="eyebrow"
          variants={reveal}
          transition={{ duration: 0.7 }}
        >
          <span className="status-dot" />
          COMPUTER SCIENCE · BUILDER · EXPLORER
        </motion.div>

        <motion.div
          className="work-marquee"
          variants={reveal}
          transition={{ duration: 0.7 }}
        >
          <div className="work-marquee-track">
            {[1, 2, 3, 4].map((item) => (
              <span className="work-marquee-item" key={item}>
                <span className="open-work-dot" />
                OPEN TO WORK
                <span className="work-star">✦</span>
                INTERNSHIPS
                <span className="work-star">✦</span>
                JOB OPPORTUNITIES
                <span className="work-star">✦</span>
                FREELANCE
                <span className="work-star">✦</span>
              </span>
            ))}
          </div>
        </motion.div>

        <motion.h1
          variants={reveal}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          I BUILD
          <br />
          SYSTEMS THAT
          <br />
          <span>SOLVE REAL</span>
          <br />
          PROBLEMS.
        </motion.h1>

        <motion.div variants={reveal} transition={{ duration: 0.8 }}>
          <TypingWords />
        </motion.div>

        <motion.p
          className="hero-description"
          variants={reveal}
          transition={{ duration: 0.8 }}
        >
          I'm a Computer Science student exploring the intersection of
          <strong>
            {" "}
            intelligent systems, full-stack engineering, and real-world problem
            solving.
          </strong>{" "}
          I don't just want to write code. I want to build things that matter.
        </motion.p>

        <motion.div
          className="hero-actions"
          variants={reveal}
          transition={{ duration: 0.8 }}
        >
          <a href="#projects" className="button-primary">
            Explore My Work →
          </a>

          <a href="#contact" className="button-secondary">
            Connect With Me
          </a>

          <a
            href="/Ashutosh_Prajapati_Resume.pdf"
            download="Ashutosh_Prajapati_Resume.pdf"
            className="button-secondary"
          >
            Download Resume ↓
          </a>
        </motion.div>

        <motion.div
          className="hero-meta"
          variants={reveal}
          transition={{ duration: 0.8 }}
        >
          <span>Based in India</span>
          <span>AI + Full Stack</span>
          <span>Always Building</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        SCROLL TO EXPLORE
      </motion.div>
    </section>
  );
}
