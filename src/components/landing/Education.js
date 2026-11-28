"use client";

import { motion } from "motion/react";
import { GraduationCap, Trophy, Lightbulb, BrainCircuit } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Top 1% of Batch",
    description: "Academic excellence among CSE batch peers.",
  },
  {
    icon: BrainCircuit,
    title: "DSA & Problem Solving",
    description: "Strong foundation in Data Structures and Algorithms.",
  },
  {
    icon: Trophy,
    title: "Code-e-Baziagar",
    description: "College-level competition — Runner-up.",
  },
  {
    icon: Lightbulb,
    title: "Ideathon Finalist",
    description:
      "Reached the final round with a Student Attendance Management System idea.",
  },
];

export default function Education() {
  return (
    <section className="section" id="education">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <div className="eyebrow">04 / THE FOUNDATION</div>
          <h2>Learning. Building. Achieving.</h2>
        </div>
        <p>
          Academic consistency, problem-solving and milestones shaping my
          engineering journey.
        </p>
      </motion.div>

      <div className="education-layout">
        <motion.article
          className="education-card"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GraduationCap size={30} />

          <span className="eyebrow">CURRENT EDUCATION</span>

          <h3>B.Tech — Computer Science & Engineering</h3>
          <p>ABES Institute of Technology</p>

          <div className="academic-stats">
            <div>
              <strong>Top 1%</strong>
              <span>In Batch</span>
            </div>
            <div>
              <strong>8.85</strong>
              <span>Average SGPA · Sem 1–4</span>
            </div>
          </div>

          <span className="education-status">Currently pursuing</span>
        </motion.article>

        <div className="achievement-list">
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="achievement-card"
                key={item.title}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
              >
                <Icon size={25} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
