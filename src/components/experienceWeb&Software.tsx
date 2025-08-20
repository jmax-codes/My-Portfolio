"use client";

import React from "react";

const experiences = [
  {
    company: "Society Studios",
    title: "Frontend Developer",
    type: "Freelance with Code Resolution",
    year: "2025",
  },
  {
    company: "Prospect House",
    title: "Frontend Developer",
    type: "Freelance",
    year: "2024",
  },
  {
    company: "Better Angels Ventures",
    title: "Fullstack Developer",
    type: "Freelance with Code Resolution",
    year: "2023",
  },
  {
    company: "Divino Harrogate",
    title: "Frontend Developer",
    type: "Freelance with Code Resolution",
    year: "2022",
  },
  {
    company: "A Touch Of Ink",
    title: "UI/UX Designer & Frontend Developer",
    type: "Freelance",
    year: "2021",
  },
];

const Experience = () => {
  return (
    <div className="text-white mt-32"> {/* Hapus max-w-6xl mx-auto */}
      <h2 className="text-5xl font-serif mb-16">Experience</h2>
      <div className="w-full border-t border-white/40">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="grid grid-cols-4 md:grid-cols-4 border-b border-white/20 py-4 text-sm md:text-base"
          >
            <div>{exp.company}</div>
            <div>{exp.title}</div>
            <div>{exp.type}</div>
            <div className="text-right">{exp.year}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
