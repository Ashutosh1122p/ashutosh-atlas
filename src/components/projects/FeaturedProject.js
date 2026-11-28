"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "001",
    name: "RailRaksha",
    category: "RAILWAY INTELLIGENCE",
    description:
      "An intelligent railway block and mega-block planning platform designed to support safer and more efficient railway maintenance planning.",
    technologies: ["React", "Python", "FastAPI", "MySQL", "Optimization"],
    accent: "emerald",
    github: "Available soon.Working on it",
  },
  {
    number: "002",
    name: "DevRecall",
    category: "AI AGENT MEMORY",
    description:
      "A session-aware project copilot that organizes project context, tasks, bugs, decisions and relationships through graph-based memory.",
    technologies: ["React", "Node.js", "Express", "FalkorDB"],
    accent: "blue",
    github: "https://github.com/Ashutosh1122p/DevRecall",
  },
  {
    number: "003",
    name: "RAKSHAK",
    category: "SOCIAL IMPACT PLATFORM",
    description:
      "A helping hand platform connecting donors, NGOs and volunteers to help and support people in need with food,money or physical help.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    accent: "warm",
    github: "https://github.com/Ashutosh1122p/RAKSHAK",
  },
  {
    number: "004",
    name: "Student Attendance",
    category: "EDUCATION TECHNOLOGY",
    description:
      "A student attendance management system featuring teacher login, attendance tracking, monthly reports and attendance insights.",
    technologies: ["HTML", "CSS", "JavaScript"],
    accent: "blue",
    github: "https://github.com/Ashutosh1122p/Attendex",
  },
];

export default function FeaturedProject() {
  return (
    <section className="section" id="projects">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <div className="eyebrow">03 / SELECTED WORK</div>
          <h2>Ideas into engineering.</h2>
        </div>

        <p>
          A collection of projects, experiments and systems built around
          real-world problems.
        </p>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-tile project-${project.accent}`}
            key={project.number}
            initial={{ opacity: 0, y: 55 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.12 }}
          >
            <div className="project-tile-top">
              <span>PROJECT / {project.number}</span>
              <ArrowUpRight size={21} />
            </div>

            <div className="project-tile-visual">
              <span>{project.number}</span>
              <div>{project.name}</div>
            </div>

            <div className="eyebrow">{project.category}</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            {project.github && /^https?:\/\//i.test(project.github) ? (
              <a
                className="text-link"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                Explore on GitHub <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="text-link project-status-note">
                {project.github || "Currently in Development"}
              </span>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
