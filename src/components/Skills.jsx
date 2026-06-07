import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "../data/portfolio";

export default function Skills({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className={`py-24 md:py-32 ${isDark ? "bg-[#0F172A]" : "bg-slate-50"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 bg-blue-500/10 ${isDark ? "text-blue-400" : "text-blue-600"}`}>
            My Skills
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-slate-50" : "text-slate-900"
            }`}
          >
            Tech{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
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
              className={`group relative p-6 rounded-2xl border transition-all duration-500 hover:-translate-y-2 ${
                isDark
                  ? "bg-[#1E293B] border-slate-700/60 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
                  : "bg-white border-slate-200 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
              }`}
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-500/5 via-transparent to-indigo-500/5" />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 transition-all duration-300 group-hover:scale-110 ${
                    isDark
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-gradient-to-br from-blue-500/15 to-indigo-500/15 text-blue-600"
                  }`}
                >
                  <skill.icon size={28} />
                </div>

                {/* Category */}
                <h3
                  className={`text-lg font-bold mb-4 ${
                    isDark ? "text-slate-50" : "text-slate-900"
                  }`}
                >
                  {skill.category}
                </h3>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, j) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: i * 0.15 + j * 0.05 + 0.3 }}
                      className={`inline-block px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105 cursor-default ${
                        isDark
                          ? "bg-slate-800 text-slate-300 hover:bg-blue-500/15 hover:text-blue-400"
                          : "bg-slate-100 text-slate-700 hover:bg-blue-500/15 hover:text-blue-600"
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
