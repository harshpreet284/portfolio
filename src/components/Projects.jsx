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
            My Work
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Featured{" "}
            <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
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
                  ? "bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] text-white shadow-lg shadow-[#3282B8]/25"
                  : isDark
                  ? "bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700"
                  : "bg-[#BBE1FA] text-gray-600 hover:text-gray-900 hover:bg-[#BBE1FA]"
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
                  ? "bg-gray-800/50 border-gray-700/50 hover:border-[#3282B8]/40 hover:shadow-2xl hover:shadow-[#3282B8]/10"
                  : "bg-white border-[#BBE1FA] hover:border-[#3282B8]/50 hover:shadow-2xl hover:shadow-[#3282B8]/15"
              }`}
            >
              {/* Project Image Placeholder */}
              <div
                className={`relative h-48 overflow-hidden ${
                  isDark
                    ? "bg-gradient-to-br from-gray-800 to-gray-700"
                    : "bg-gradient-to-br from-[#BBE1FA] to-[#BBE1FA]"
                }`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-[#3282B8]"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <project.icon size={64} strokeWidth={1.5} />
                  </motion.div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Tech tags on hover */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-medium bg-white/20 backdrop-blur-md text-white rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className={`text-xl font-bold mb-2 group-hover:text-[#3282B8] transition-colors ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {project.title}
                </h3>
                <p className="text-[#3282B8] text-sm font-medium mb-3">
                  {project.subtitle}
                </p>
                <p
                  className={`text-sm mb-4 leading-relaxed ${
                    isDark ? "text-gray-400" : "text-gray-600"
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
                        isDark ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      <ChevronRight
                        size={14}
                        className="text-[#3282B8] mt-0.5 flex-shrink-0"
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
                        ? "bg-gray-700 text-gray-200 hover:bg-[#3282B8]/15 hover:text-[#3282B8]"
                        : "bg-[#BBE1FA] text-gray-700 hover:bg-[#3282B8]/15 hover:text-[#2b7a7e]"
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
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] text-white shadow-md shadow-[#3282B8]/20 hover:shadow-lg hover:shadow-[#3282B8]/30 transition-all duration-300"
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
