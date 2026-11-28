
"use client";

import { motion } from "motion/react";

export default function Navbar() {
  return (
    <motion.nav
      className="topbar"
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <a href="/" className="brand">
        <span className="brand-mark">A.</span>
        <span>ASHUTOSH PRAJAPATI</span>
      </a>

      <div className="nav-links">
        <motion.a href="#about-me" whileHover={{ y: -3 }}>
          About
        </motion.a>

        <motion.a href="#skills" whileHover={{ y: -3 }}>
          Skills
        </motion.a>

        <motion.a href="#education" whileHover={{ y: -3 }}>
          Education
        </motion.a>

        <motion.a href="#projects" whileHover={{ y: -3 }}>
          Projects
        </motion.a>

        <motion.a
          href="https://github.com/Ashutosh1122p"
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -3 }}
        >
          GitHub →
        </motion.a>

        <motion.a
          className="nav-cta"
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          Let's Connect →
        </motion.a>
      </div>
    </motion.nav>
  );
}
