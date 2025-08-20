"use client";

export default function About() {
  return (
    <section id="about" className="text-white px-6 md:px-20 max-w-4xl mx-auto py-20">
      <h2 className="text-5xl md:text-6xl font-serif font-semibold mb-10">About Me</h2>

      <p className="text-lg leading-relaxed mb-6">
        I craft 👨🏻‍💻 web experiences that blend clarity, impact, and usability. With a strong background in Web Development and a genuine love for building digital things, I thrive at the intersection of 🤖 code and ✨ creativity.
      </p>

      <p className="text-lg leading-relaxed mb-6">
        My journey started from curiosity, evolved through countless late-night bug hunts, and now spans various real-world projects—ranging from landing pages to interactive dashboards. I’m passionate about solving problems that matter, using scalable and human-centered solutions.
      </p>

      <p className="text-lg leading-relaxed mb-6">
        I believe in clear communication 🗣️, strategic thinking ♟️, and a sprinkle of 📍 playfulness in every project. Whether it’s an early-stage MVP 🚀 or a large-scale system 🧠, I bring structure, focus, and fun into every line of code.
      </p>

      <div className="mt-10">
        <p className="text-xl font-semibold mb-4">🎯 Core Values</p>
        <ul className="list-disc pl-6 space-y-2 text-lg">
          <li>
            🕰️ <strong>Timeliness</strong> — I respect deadlines and thrive on consistent delivery without cutting corners.
          </li>
          <li>
            🔍 <strong>Attention to Detail</strong> — From code readability to UI precision, I value craftsmanship.
          </li>
          <li>
            📢 <strong>Clear Communication</strong> — I keep ideas transparent, feedback loops open, and progress on track.
          </li>
          <li>
            🎤 <strong>Public Speaking</strong> — I enjoy sharing knowledge, presenting ideas clearly, and creating dialogue in communities and teams.
          </li>
        </ul>
      </div>
    </section>
  );
}
