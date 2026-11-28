"use client";

import { motion } from "motion/react";

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <p className="footer-tagline">DESIGNED TO EXPLORE. BUILT TO ENGINEER.</p>

      <div className="footer-bottom">
        <span>© 2026 Ashutosh Prajapati. All rights reserved.</span>
        <a href="#about-me">BACK TO TOP ↑</a>
      </div>
    </motion.footer>
  );
}
