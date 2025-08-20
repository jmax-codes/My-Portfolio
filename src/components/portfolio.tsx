"use client";

import { useState } from "react";
import VideoPlayer from "./videoPlayer";
import ProjectCarousel from "./projectCarousel";
import Experience from "./experienceWeb&Software"; 
import Reveal from "./reveal"; 

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("web");

  return (
    <div className="py-16 px-4 text-white bg-black">
      <h1 className="text-center text-3xl md:text-4xl font-serif mb-10">Portfolio</h1>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {["web", "creative", "producer"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 border rounded-full text-sm font-medium transition-all duration-300 min-w-max ${
              activeTab === tab
                ? "bg-white text-black"
                : "border-white text-white hover:bg-white hover:text-black"
            }`}
          >
            {tab === "web" && "Web & Software"}
            {tab === "creative" && "Model & Creative Art"}
            {tab === "producer" && "Producer"}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto space-y-24">
        {activeTab === "web" && (
          <>
            <Reveal>
              <ProjectCarousel />
            </Reveal>
            <Reveal>
              <Experience />
            </Reveal>
          </>
        )}

        {activeTab === "creative" && (
          <Reveal>
            <VideoPlayer src="/video/to-be-continued.mp4" />
          </Reveal>
        )}

        {activeTab === "producer" && (
          <Reveal>
            <VideoPlayer src="/video/to-be-continued.mp4" />
          </Reveal>
        )}
      </div>
    </div>
  );
};

export default Portfolio;