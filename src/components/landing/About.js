
"use client";

import { motion } from "motion/react";
import { GraduationCap, BrainCircuit, Code2 } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Computer Science",
    description: "B.Tech CSE student",
  },
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building practical web applications using modern technologies.",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Exploring machine learning and intelligent systems.",
  },
];

export default function About() {
  return (
    <section className="section" id="about-me">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <div className="eyebrow">01 / THE ENGINEER</div>
          <h2>Curiosity drives my engineering.</h2>
        </div>
        <p>
          I am a Computer Science student passionate about
          building technology that solves real-world problems.
        </p>
      </motion.div>

      <div className="about-content about-portrait-layout">
        <motion.div
          className="about-portrait"
          initial={{ opacity: 0, scale: 0.94, x: -30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <img
            src="/ashutosh-portrait.webp"
            alt="Ashutosh Prajapati"
          />
          <div className="portrait-caption">
            <span>THE BUILDER</span>
            <span>ASHUTOSH PRAJAPATI</span>
          </div>
        </motion.div>

        <div className="about-details">
          <motion.div
            className="about-intro"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">BEYOND THE CODE</span>
            <h3>
              Learning today.
              <br />
              Engineering tomorrow.
            </h3>
            <p>
              My journey revolves around software development,
              problem-solving, and exploring artificial intelligence.
              I enjoy turning ideas into useful digital products
              and continuously improving my engineering skills.
            </p>
          </motion.div>

          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-highlight"
                  key={item.title}
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                >
                  <Icon size={24} />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
