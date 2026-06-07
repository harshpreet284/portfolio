import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "../data/portfolio";

export default function Education({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="education"
      className={`py-24 md:py-32 ${isDark ? "bg-[#1E293B]" : "bg-white"}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 bg-blue-500/10 ${isDark ? "text-blue-400" : "text-blue-600"}`}>
            Education
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-slate-50" : "text-slate-900"
            }`}
          >
            Academic{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-0.5 bg-gradient-to-b ${
              isDark
                ? "from-blue-500/60 via-indigo-500/30 to-transparent"
                : "from-blue-500/40 via-indigo-400/20 to-transparent"
            }`}
          />

          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.2 }}
              className={`relative flex items-center mb-12 last:mb-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/40"
                  whileHover={{ scale: 1.5 }}
                />
              </div>

              {/* Content card */}
              <div
                className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? "md:pr-8" : "md:pl-8"
                }`}
              >
                <motion.div
                  className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                    isDark
                      ? "bg-slate-900 border-slate-700/50 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5"
                      : "bg-gradient-to-br from-white to-slate-50 border-slate-200 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10"
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-blue-500/10">
                      <item.icon size={20} className={isDark ? "text-blue-400" : "text-blue-600"} />
                    </div>
                    <span
                      className={`text-sm font-medium px-3 py-1 rounded-full ${
                        isDark
                          ? "bg-slate-800 text-slate-300"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-bold mb-2 ${
                      isDark ? "text-slate-50" : "text-slate-900"
                    }`}
                  >
                    {item.degree}
                  </h3>
                  <p
                    className={`text-sm mb-3 ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {item.institution}
                  </p>
                  <span className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold bg-gradient-to-r from-blue-500/10 to-indigo-500/10 ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                    {item.score}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
