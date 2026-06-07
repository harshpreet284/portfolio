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
        isDark ? "bg-[#1B262C]" : "bg-[#BBE1FA]"
      }`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl ${
            isDark ? "bg-[#0F4C75]/20" : "bg-[#BBE1FA]/30"
          }`}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl ${
            isDark ? "bg-[#0F4C75]/20" : "bg-[#3282B8]/20"
          }`}
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className={`absolute top-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl ${
            isDark ? "bg-[#0F4C75]/10" : "bg-[#BBE1FA]/40"
          }`}
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className={`absolute inset-0 opacity-[0.03] ${isDark ? "opacity-[0.05]" : ""}`}
        style={{
          backgroundImage: `radial-gradient(circle, ${isDark ? "#3282B8" : "#3282B8"} 1px, transparent 1px)`,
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
              className={`w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 mx-auto ${
                isDark ? "border-[#3282B8]/40" : "border-[#3282B8]/50"
              }`}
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
              className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-400 rounded-full border-4 border-white dark:border-gray-950"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          className={`text-lg md:text-xl font-medium mb-4 ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}
          variants={itemVariants}
        >
          👋 Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          className={`text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 tracking-tight ${
            isDark ? "text-white" : "text-gray-900"
          }`}
          variants={itemVariants}
        >
          Harshpreet{" "}
          <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
            Singh
          </span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 h-12 flex items-center justify-center"
          variants={itemVariants}
        >
          <span className="bg-gradient-to-r from-[#3282B8] to-[#2b7a7e] bg-clip-text text-transparent">
            {displayText}
          </span>
          <motion.span
            className="inline-block w-0.5 h-8 bg-[#3282B8] ml-1"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${
            isDark ? "text-gray-400" : "text-gray-600"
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
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] text-white font-semibold rounded-xl shadow-lg shadow-[#3282B8]/25 hover:shadow-xl hover:shadow-[#3282B8]/40 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Eye size={18} />
            View Projects
          </motion.a>

          <motion.a
            href="#"
            className={`group relative inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-xl border-2 transition-all duration-300 ${
              isDark
                ? "border-[#3282B8]/30 text-[#3282B8] hover:bg-[#3282B8]/10"
                : "border-[#3282B8] text-[#3282B8] hover:bg-[#3282B8]/5"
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
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`group relative inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-xl transition-all duration-300 ${
              isDark
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                : "bg-white/70 text-gray-700 hover:bg-white shadow-md"
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={18} />
            Contact Me
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll down indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className={`flex flex-col items-center gap-2 ${
            isDark ? "text-gray-500" : "text-gray-400"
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
