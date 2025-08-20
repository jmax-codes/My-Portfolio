// /components/projectCarousel.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Experience from "./experienceWeb&Software";

const projects = [
  {
    name: "Coca Cola Website",
    summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "/project/project-1.jpg",
  },
  {
    name: "Reborn Design Profile",
    summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "/project/project-2.jpg",
  },
  {
    name: "Air Jordan Store",
    summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "/project/project-3.jpg",
  },
];

const ProjectCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = projects.length;

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % total);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + total) % total);

  const project = projects[currentIndex];

  return (
    <div className="space-y-32">
      {/* Carousel Section */}
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Project Info */}
        <div className="bg-black p-6 rounded-xl border w-full md:w-1/2 shadow-md">
          <h2 className="text-2xl font-bold mb-4">{project.name}</h2>
          <p className="text-white/80">{project.summary}</p>
        </div>

        {/* Project Image + Arrows */}
        <div className="relative w-full md:w-1/2 aspect-video rounded-xl overflow-hidden">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover"
          />
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl"
          >
            ⟵
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl"
          >
            ⟶
          </button>
        </div>
      </div>

      {/* Experience Section */}
    </div>
  );
};

export default ProjectCarousel;
