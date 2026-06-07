import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { certifications } from "../data/portfolio";

export default function Certifications({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="certifications"
      className={`py-24 md:py-32 ${isDark ? "bg-[#1B262C]" : "bg-[#BBE1FA]"}`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold bg-[#3282B8]/10 text-[#3282B8] mb-4">
            Certifications
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Achievements &{" "}
            <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
              Certificates
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15 }}
              className={`group relative p-6 rounded-2xl border text-center transition-all duration-500 hover:-translate-y-2 ${
                isDark
                  ? "bg-gray-900/80 border-gray-800 hover:border-[#3282B8]/40 hover:shadow-2xl hover:shadow-[#3282B8]/10"
                  : "bg-white/70 border-[#BBE1FA] hover:border-[#3282B8]/50 hover:shadow-2xl hover:shadow-[#3282B8]/15"
              }`}
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#3282B8]/5 via-transparent to-[#BBE1FA]/5" />

              <div className="relative z-10">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 transition-all duration-300 group-hover:scale-110 ${
                    isDark
                      ? "bg-[#3282B8]/10 text-[#3282B8]"
                      : "bg-gradient-to-br from-[#3282B8]/15 to-[#BBE1FA]/15 text-[#3282B8]"
                  }`}
                >
                  <cert.icon size={32} />
                </div>

                <h3
                  className={`text-lg font-bold mb-2 ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {cert.title}
                </h3>

                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    isDark
                      ? "bg-gray-800 text-gray-400"
                      : "bg-[#BBE1FA] text-gray-500"
                  }`}
                >
                  {cert.provider}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
