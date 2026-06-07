import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, MessageCircle, Eye } from "lucide-react";
import profilePhoto from "../assets/profile.jpeg";

const titles = [
  "Software Engineer",
  "Frontend Developer",
  "AI Enthusiast",
  "React Developer",
  "Problem Solver",
];

export default function Hero({ isDark }) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const currentTitle = titles[titleIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentTitle.substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);

          if (charIndex + 1 === currentTitle.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayText(currentTitle.substring(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);

          if (charIndex - 1 === 0) {
            setIsDeleting(false);
            setTitleIndex((prev) => (prev + 1) % titles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, titleIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        isDark ? "bg-[#0F172A]" : "bg-slate-50"
      }`}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl ${
            isDark ? "bg-blue-500/20" : "bg-blue-400/15"
          }`}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl ${
            isDark ? "bg-indigo-500/20" : "bg-indigo-400/15"
          }`}
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className={`absolute top-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl ${
            isDark ? "bg-cyan-500/10" : "bg-cyan-400/10"
          }`}
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, ${isDark ? "rgba(59,130,246,0.08)" : "rgba(99,102,241,0.06)"} 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Avatar */}
        <motion.div className="mb-8" variants={itemVariants}>
          <div className="relative inline-block">
            <motion.div
              className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 mx-auto border-blue-500/40 shadow-xl shadow-blue-500/20"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src={profilePhoto}
                alt="Harshpreet Singh"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              className={`absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full border-4 ${
                isDark ? "border-[#0F172A]" : "border-slate-50"
              }`}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          className={`text-lg md:text-xl font-medium mb-4 ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
          variants={itemVariants}
        >
          👋 Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          className={`text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 tracking-tight ${
            isDark ? "text-slate-50" : "text-slate-900"
          }`}
          variants={itemVariants}
        >
          Harshpreet{" "}
          <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Singh
          </span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 h-12 flex items-center justify-center"
          variants={itemVariants}
        >
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {displayText}
          </span>
          <motion.span
            className="inline-block w-0.5 h-8 bg-blue-500 ml-1"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
          variants={itemVariants}
        >
          Building modern web applications and continuously exploring AI,
          software engineering, and emerging technologies.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          variants={itemVariants}
        >
          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Eye size={18} />
            View Projects
          </motion.a>

          <motion.a
            href="#"
            className={`inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-xl border-2 transition-all duration-300 ${
              isDark
                ? "border-blue-500/40 text-blue-400 hover:bg-blue-500/10 hover:border-blue-500/60"
                : "border-blue-600 text-blue-600 hover:bg-blue-500/5"
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={18} />
            Download Resume
          </motion.a>

          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-xl transition-all duration-300 ${
              isDark
                ? "bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"
                : "bg-white text-slate-700 hover:bg-slate-50 shadow-md border border-slate-200"
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={18} />
            Contact Me
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          }}
          className={`flex flex-col items-center gap-2 ${
            isDark ? "text-slate-500" : "text-slate-400"
          }`}
        >
          <span className="text-xs font-medium tracking-widest uppercase">
            Scroll Down
          </span>
          <ArrowDown size={18} />
        </a>
      </motion.div>
    </section>
  );
}
