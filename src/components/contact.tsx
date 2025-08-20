import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Mail, Phone, Send } from "lucide-react";

export default function ContactSection() {
  const [hovered, setHovered] = useState<"ig" | "mail" | "phone" | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    message: "",
  });

  const handleSubmit = () => {
    const mailto = `mailto:maxta.careers@gmail.com?subject=Portfolio Contact&body=${encodeURIComponent(
      `From: ${form.fname} ${form.lname}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )}`;
    window.location.href = mailto;
  };

  return (
    <section className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center gap-8 px-4">
      <h2 className="text-4xl md:text-5xl font-serif text-center">Reach Out to Me</h2>

      <div className="flex gap-6 md:gap-8 mt-6">
        {/* Instagram */}
        <motion.div
          whileHover={{ scale: 1.2 }}
          onHoverStart={() => setHovered("ig")}
          onHoverEnd={() => setHovered(null)}
          className="bg-[#111] p-5 rounded-xl cursor-pointer"
          onClick={() =>
            window.open("https://instagram.com/k_j.maxwell_t  ", "_blank")
          }
        >
          <Instagram className="w-8 h-8 md:w-10 md:h-10 text-white" />
        </motion.div>

        {/* Email */}
        <motion.div
          whileHover={{ scale: 1.2 }}
          onHoverStart={() => setHovered("mail")}
          onHoverEnd={() => setHovered(null)}
          className="bg-[#111] p-5 rounded-xl cursor-pointer"
          onClick={() => setShowForm(true)}
        >
          <Mail className="w-8 h-8 md:w-10 md:h-10 text-white" />
        </motion.div>

        {/* Phone */}
        <motion.div
          whileHover={{ scale: 1.2 }}
          onHoverStart={() => setHovered("phone")}
          onHoverEnd={() => setHovered(null)}
          className="bg-[#111] p-5 rounded-xl"
        >
          <Phone className="w-8 h-8 md:w-10 md:h-10 text-white" />
        </motion.div>
      </div>

      {/* Hovered Text */}
      {hovered && (
        <p className="text-base md:text-lg text-center mt-2">
          {hovered === "ig" && "Instagram"}
          {hovered === "mail" && "Gmail"}
          {hovered === "phone" && "(+62 878-6889-8855)"}
        </p>
      )}

      {/* Contact Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#111] p-6 rounded-2xl w-full max-w-md space-y-4 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-white text-xl"
            >
              ✕
            </button>
            <h3 className="text-xl md:text-2xl font-semibold">Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                className="bg-[#222] text-white p-3 rounded-md"
                placeholder="First Name"
                value={form.fname}
                onChange={(e) => setForm({ ...form, fname: e.target.value })}
              />
              <input
                className="bg-[#222] text-white p-3 rounded-md"
                placeholder="Last Name"
                value={form.lname}
                onChange={(e) => setForm({ ...form, lname: e.target.value })}
              />
            </div>
            <input
              className="bg-[#222] text-white p-3 w-full rounded-md"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              className="bg-[#222] text-white p-3 w-full rounded-md h-28"
              placeholder="Your message..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button
              onClick={handleSubmit}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-md bg-blue-600 hover:bg-blue-700 transition text-white font-medium"
            >
              <Send className="w-5 h-5" />
              Send to maxta.careers@gmail.com
            </button>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="absolute bottom-8 right-6 md:bottom-10 md:right-10 flex items-center gap-3 cursor-pointer group">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform group-hover:translate-x-1"
        >
          <path d="M4 4v5a3 3 0 0 0 3 3h13" />
          <polyline points="16 16 20 12 16 8" />
        </svg>
        <span className="text-white text-lg font-sans group-hover:underline">
          Let&apos;s collaborate
        </span>
      </div>
    </section>
  );
}