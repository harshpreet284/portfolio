import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { certifications } from "../data/portfolio";

export default function Certifications({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="certifications"
      className={`py-24 md:py-32 ${isDark ? "bg-[#0F172A]" : "bg-slate-50"}`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 bg-blue-500/10 ${isDark ? "text-blue-400" : "text-blue-600"}`}>
            Certifications
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-slate-50" : "text-slate-900"
            }`}
          >
            Achievements &{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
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
                  ? "bg-[#1E293B] border-slate-700/60 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
                  : "bg-white border-slate-200 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10"
              }`}
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-500/5 via-transparent to-indigo-500/5" />

              <div className="relative z-10 flex flex-col items-center">
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-2xl mb-4 transition-all duration-300 group-hover:scale-110 ${
                    isDark
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-gradient-to-br from-blue-500/15 to-indigo-500/15 text-blue-600"
                  }`}
                >
                  <cert.icon size={32} />
                </div>

                <h3
                  className={`text-lg font-bold mb-2 text-center ${
                    isDark ? "text-slate-50" : "text-slate-900"
                  }`}
                >
                  {cert.title}
                </h3>

                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    isDark
                      ? "bg-slate-800 text-slate-400"
                      : "bg-slate-100 text-slate-500"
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
