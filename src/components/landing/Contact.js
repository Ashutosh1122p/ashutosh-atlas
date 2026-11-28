"use client";

import { motion } from "motion/react";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";
export default function Contact() {
  return (
    <section className="section" id="contact">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div>
          <div className="eyebrow">05 / OPEN TO OPPORTUNITIES</div>
          <h2>Let's build something meaningful.</h2>
        </div>

        <p>
          Currently open to Software Development, Full Stack Development with
          AI/ML internships, entry-level roles, and freelance opportunities.
          Let's connect and build something meaningful.
        </p>
      </motion.div>

      <motion.div
        className="contact-links"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <a
          className="button-primary"
          href="https://mail.google.com/mail/?view=cm&fs=1&to=ashut1122p@gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <a
          href="https://www.linkedin.com/in/ashutosh-prajapati-02634a314/"
          target="_blank"
          rel="noreferrer"
        >
          <BriefcaseBusiness size={17} /> LinkedIn
        </a>
        <a
          href="https://github.com/Ashutosh1122p"
          target="_blank"
          rel="noreferrer"
        >
          <Code2 size={17} /> GitHub
        </a>
        <a href="tel:+919198569751">
          <Phone size={17} /> +91 9198569751
        </a>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=ashut1122p@gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          <Mail size={17} /> Email
        </a>
      </motion.div>
    </section>
  );
}
