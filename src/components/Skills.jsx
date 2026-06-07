import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "../data/portfolio";

export default function Skills({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className={`py-24 md:py-32 ${isDark ? "bg-[#1B262C]" : "bg-[#BBE1FA]"}`}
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
            My Skills
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Tech{" "}
            <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
              Arsenal
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className={`group relative p-6 rounded-2xl border backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 ${
                isDark
                  ? "bg-gray-900/80 border-gray-800 hover:border-[#3282B8]/40 hover:shadow-2xl hover:shadow-[#3282B8]/10"
                  : "bg-white/70 border-[#BBE1FA] hover:border-[#3282B8]/50 hover:shadow-2xl hover:shadow-[#3282B8]/15"
              }`}
            >
              {/* Glow effect on hover */}
              <div
                className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  isDark
                    ? "bg-gradient-to-br from-[#3282B8]/5 via-transparent to-[#BBE1FA]/5"
                    : "bg-gradient-to-br from-[#3282B8]/5 via-transparent to-[#BBE1FA]/5"
                }`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 transition-all duration-300 group-hover:scale-110 ${
                    isDark
                      ? "bg-[#3282B8]/10 text-[#3282B8]"
                      : "bg-gradient-to-br from-[#3282B8]/15 to-[#BBE1FA]/15 text-[#3282B8]"
                  }`}
                >
                  <skill.icon size={28} />
                </div>

                {/* Category */}
                <h3
                  className={`text-lg font-bold mb-4 ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {skill.category}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, j) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: i * 0.15 + j * 0.05 + 0.3 }}
                      className={`inline-block px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105 cursor-default ${
                        isDark
                          ? "bg-gray-800 text-gray-300 hover:bg-[#3282B8]/15 hover:text-[#3282B8]"
                          : "bg-[#BBE1FA] text-gray-700 hover:bg-[#3282B8]/15 hover:text-[#2b7a7e]"
                      }`}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
