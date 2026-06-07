import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "../data/portfolio";

export default function Education({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="education"
      className={`py-24 md:py-32 ${isDark ? "bg-gray-900" : "bg-white"}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-[#3282B8]/10 text-[#3282B8] mb-4">
            Education
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Academic{" "}
            <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-0.5 ${
              isDark
                ? "bg-gradient-to-b from-[#3282B8]/50 via-[#BBE1FA]/30 to-transparent"
                : "bg-gradient-to-b from-[#3282B8]/40 via-[#BBE1FA]/20 to-transparent"
            }`}
          />

          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.2 }}
              className={`relative flex items-center mb-12 last:mb-0 ${
                i % 2 === 0
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  className="w-4 h-4 rounded-full bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] shadow-lg shadow-[#3282B8]/30"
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
                      ? "bg-gray-800/60 border-gray-700/50 hover:border-[#3282B8]/30 hover:shadow-xl hover:shadow-[#3282B8]/5"
                      : "bg-gradient-to-br from-white to-[#BBE1FA]/50 border-[#BBE1FA] hover:border-[#3282B8]/50 hover:shadow-xl hover:shadow-[#3282B8]/10"
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`p-2 rounded-xl ${
                        isDark ? "bg-[#3282B8]/10" : "bg-[#3282B8]/10"
                      }`}
                    >
                      <item.icon size={20} className="text-[#3282B8]" />
                    </div>
                    <span
                      className={`text-sm font-medium px-3 py-1 rounded-full ${
                        isDark
                          ? "bg-gray-700 text-gray-300"
                          : "bg-[#BBE1FA] text-gray-600"
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-bold mb-2 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {item.degree}
                  </h3>
                  <p
                    className={`text-sm mb-3 ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {item.institution}
                  </p>
                  <span className="inline-block px-3 py-1 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#3282B8]/10 to-[#BBE1FA]/10 text-[#3282B8]">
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
