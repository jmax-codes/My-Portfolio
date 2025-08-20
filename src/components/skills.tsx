"use client";

import { motion } from "framer-motion";

const skills = [
  {
    title: "Front-End Skills",
    description: "Technologies like HTML, CSS, JavaScript, React, Angular",
  },
  {
    title: "Back-End Skills",
    description: "Frameworks and languages like Node.js, Express, Django",
  },
  {
    title: "DevOps & Tools",
    description: "Docker, Git, Jenkins, AWS",
  },
];

const Skills = () => {
  return (
    <section className="min-h-screen px-6 md:px-24 py-24 bg-black text-white">
      <motion.h2
        className="text-6xl md:text-7xl font-light mb-20"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>

      <div className="relative border-l border-white/30 pl-8 space-y-16">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="relative"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Timeline circle */}
            <div className="absolute -left-[23px] top-1.5 w-4 h-4 rounded-full border-4 border-white bg-black" />

            {/* Content */}
            <h3 className="text-lg font-semibold mb-1">{skill.title}:</h3>
            <p className="text-white/80">{skill.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
