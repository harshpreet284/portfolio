import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Code2, GraduationCap, Lightbulb, Target } from "lucide-react";
import { stats } from "../data/portfolio";

function AnimatedCounter({ value, suffix = "", decimals = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const step = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, step);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function About({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: GraduationCap,
      title: "B.Tech CSE Student",
      description: "2023–2027 | CGPA: 8.09",
    },
    {
      icon: Code2,
      title: "Web Development",
      description: "React, JavaScript, Modern UI",
    },
    {
      icon: Lightbulb,
      title: "AI & DSA",
      description: "AI, Data Structures & Algorithms",
    },
    {
      icon: Target,
      title: "Real-World Projects",
      description: "Building practical applications",
    },
  ];

  return (
    <section
      id="about"
      className={`py-24 md:py-32 ${isDark ? "bg-gray-900" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-[#3282B8]/10 text-[#3282B8] mb-4">
            About Me
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Get to Know{" "}
            <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p
              className={`text-lg leading-relaxed mb-6 ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              I'm a{" "}
              <span className="font-semibold text-[#3282B8]">
                B.Tech Computer Science
              </span>{" "}
              student (2023–2027) with a CGPA of{" "}
              <span className="font-semibold text-[#3282B8]">8.09</span>,
              passionate about building modern web applications and exploring
              the frontiers of technology.
            </p>
            <p
              className={`text-lg leading-relaxed mb-8 ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              I specialize in{" "}
              <span className="font-semibold">React</span> and{" "}
              <span className="font-semibold">JavaScript</span>, with a strong
              foundation in Data Structures & Algorithms. I'm constantly
              learning and building real-world projects to sharpen my skills in
              web development, AI, and emerging technologies.
            </p>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`p-4 rounded-xl border transition-all duration-300 group hover:-translate-y-1 ${
                    isDark
                      ? "bg-gray-800/50 border-gray-700/50 hover:border-[#3282B8]/30 hover:shadow-lg hover:shadow-[#3282B8]/5"
                      : "bg-[#BBE1FA]/50 border-[#BBE1FA] hover:border-[#3282B8]/50 hover:shadow-lg hover:shadow-[#3282B8]/10"
                  }`}
                >
                  <item.icon
                    size={24}
                    className="text-[#3282B8] mb-3 group-hover:scale-110 transition-transform"
                  />
                  <h3
                    className={`font-semibold text-sm mb-1 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className={`relative overflow-hidden p-6 rounded-2xl text-center group hover:-translate-y-1 transition-all duration-300 ${
                    isDark
                      ? "bg-gray-800/80 border border-gray-700/50 hover:border-[#3282B8]/30 hover:shadow-xl hover:shadow-[#3282B8]/5"
                      : "bg-gradient-to-br from-white to-[#BBE1FA] border border-[#BBE1FA] hover:shadow-xl hover:shadow-[#3282B8]/15"
                  }`}
                >
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                      isDark
                        ? "bg-gradient-to-br from-[#3282B8]/5 to-transparent"
                        : "bg-gradient-to-br from-[#3282B8]/10 to-transparent"
                    }`}
                  />
                  <div className="relative z-10">
                    <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent mb-2">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.label === "CGPA" ? "" : "+"}
                        decimals={stat.label === "CGPA" ? 2 : 0}
                      />
                    </div>
                    <p
                      className={`text-sm font-medium ${
                        isDark ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
