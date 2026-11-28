
"use client";

import { motion } from "motion/react";
import {
  Code2,
  Globe,
  BrainCircuit,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    title: "Programming",
    skills: ["C", "Java", "Python", "JavaScript"],
  },
  {
    icon: Globe,
    title: "Frontend Development",
    skills: ["HTML", "CSS", "React", "Bootstrap", "Tailwind CSS"],
  },
  {
    icon: Database,
    title: "Backend & Database",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    skills: ["Python", "Machine Learning", "Deep Learning"],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Postman","Docker"],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <div className="eyebrow">02 / TECHNICAL ARSENAL</div>
          <h2>Technologies I work with.</h2>
        </div>
        <p>
          Tools and technologies I use to build applications,
          explore intelligent systems, and solve engineering problems.
        </p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.article
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Icon size={25} />
              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
