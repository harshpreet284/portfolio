import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, ChevronRight } from "lucide-react";
import { Github } from "./Icons";
import { projects } from "../data/portfolio";

const categories = ["all", "frontend"];

export default function Projects({ isDark }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className={`py-24 md:py-32 ${isDark ? "bg-[#1E293B]" : "bg-white"}`}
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
            My Work
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-slate-50" : "text-slate-900"
            }`}
          >
            Featured{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 rounded-xl text-sm font-semibold capitalize transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/25"
                  : isDark
                  ? "bg-slate-800 text-slate-400 hover:text-slate-50 hover:bg-slate-700"
                  : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15 }}
              className={`group relative rounded-2xl overflow-hidden border transition-all duration-500 hover:-translate-y-3 ${
                isDark
                  ? "bg-slate-900 border-slate-700/50 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
                  : "bg-white border-slate-200 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10"
              }`}
            >
              {/* Project thumbnail */}
              <div
                className={`relative h-48 overflow-hidden ${
                  isDark
                    ? "bg-gradient-to-br from-slate-800 to-slate-900"
                    : "bg-gradient-to-br from-slate-100 to-blue-50"
                }`}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className={isDark ? "text-blue-400" : "text-blue-500"}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <project.icon size={64} strokeWidth={1.5} />
                    </motion.div>
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/0 to-slate-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Tech tags on hover */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-medium bg-white/15 backdrop-blur-md text-white rounded-md border border-white/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className={`text-xl font-bold mb-2 transition-colors ${
                    isDark
                      ? "text-slate-50 group-hover:text-blue-400"
                      : "text-slate-900 group-hover:text-blue-600"
                  }`}
                >
                  {project.title}
                </h3>
                <p className={`text-sm font-medium mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                  {project.subtitle}
                </p>
                <p
                  className={`text-sm mb-4 leading-relaxed ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {project.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2 text-sm ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      <ChevronRight
                        size={14}
                        className={`mt-0.5 flex-shrink-0 ${isDark ? "text-blue-400" : "text-blue-500"}`}
                      />
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      isDark
                        ? "bg-slate-800 text-slate-300 hover:bg-blue-500/15 hover:text-blue-400 border border-slate-700"
                        : "bg-slate-100 text-slate-700 hover:bg-blue-500/10 hover:text-blue-600 border border-slate-200"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Github size={16} />
                    GitHub
                  </motion.a>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink size={16} />
                    View
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
