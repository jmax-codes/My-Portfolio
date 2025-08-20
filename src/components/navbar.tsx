"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [hoverJM, setHoverJM] = useState(false);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="glass-effect fixed top-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 shadow-lg max-w-[90vw] w-fit rounded-full border border-white/10 text-xs md:text-sm">
      <div className="flex items-center gap-4 md:gap-6">
        {/* Left Links */}
        <ul className="flex gap-3 md:gap-6 text-white font-medium">
          <li>
            <button
              onClick={() => scrollToSection("about")}
              className="hover:opacity-70 transition"
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="hover:opacity-70 transition"
            >
              Portfolio
            </button>
          </li>
        </ul>

        {/* Center: JM / John Maxta */}
        <button
          onClick={() => scrollToSection("hero")}
          onMouseEnter={() => setHoverJM(true)}
          onMouseLeave={() => setHoverJM(false)}
          className="text-white font-bold relative h-6 w-[80px] md:w-[100px] overflow-hidden flex items-center justify-center"
        >
          <AnimatePresence initial={false}>
            {hoverJM ? (
              <motion.div
                key="johnmaxta"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="absolute text-xs md:text-sm"
              >
                John Maxta
              </motion.div>
            ) : (
              <motion.div
                key="jm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="absolute"
              >
                JM
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Right Links */}
        <ul className="flex gap-3 md:gap-6 text-white font-medium">
          <li>
            <button
              onClick={() => scrollToSection("contact")}
              className="hover:opacity-70 transition"
            >
              Contact
            </button>
          </li>
          <li>
            <a
              href="/resume.pdf"
              download
              className="hover:opacity-70 transition flex items-center gap-1"
            >
              Resume <span className="text-xs">⬇</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}