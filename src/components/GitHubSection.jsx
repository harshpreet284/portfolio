import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Users,
  BookOpen,
  Star,
  GitFork,
  ExternalLink,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Github } from "./Icons";
import { useGitHub } from "../hooks/useGitHub";

export default function GitHubSection({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { profile, repos, loading, error } = useGitHub();

  if (loading) {
    return (
      <section
        id="github"
        className={`py-24 md:py-32 ${isDark ? "bg-[#1B262C]" : "bg-[#BBE1FA]"}`}
      >
        <div className="flex items-center justify-center gap-3">
          <Loader2 className="animate-spin text-[#3282B8]" size={24} />
          <span className={isDark ? "text-gray-400" : "text-gray-500"}>
            Loading GitHub data...
          </span>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        id="github"
        className={`py-24 md:py-32 ${isDark ? "bg-[#1B262C]" : "bg-[#BBE1FA]"}`}
      >
        <div className="flex items-center justify-center gap-3">
          <AlertCircle className="text-red-400" size={24} />
          <span className={isDark ? "text-gray-400" : "text-gray-500"}>
            Unable to load GitHub data. Please check back later.
          </span>
        </div>
      </section>
    );
  }

  return (
    <section
      id="github"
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
            Open Source
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            My{" "}
            <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
              GitHub
            </span>
          </h2>
        </motion.div>

        {/* Profile Card */}
        {profile && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className={`max-w-3xl mx-auto mb-12 p-8 rounded-2xl border backdrop-blur-sm ${
              isDark
                ? "bg-gray-900/80 border-gray-800"
                : "bg-white/70 border-[#BBE1FA]"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <img
                src={profile.avatar_url}
                alt={profile.name || profile.login}
                className="w-24 h-24 rounded-full border-2 border-[#3282B8]/40"
              />
              <div className="text-center sm:text-left flex-1">
                <h3
                  className={`text-2xl font-bold mb-1 ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {profile.name || profile.login}
                </h3>
                <p
                  className={`text-sm mb-4 ${
                    isDark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  @{profile.login}
                  {profile.bio && ` · ${profile.bio}`}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-6">
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-[#3282B8]" />
                    <span
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {profile.public_repos}
                    </span>
                    <span
                      className={`text-sm ${
                        isDark ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      repos
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-[#3282B8]" />
                    <span
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {profile.followers}
                    </span>
                    <span
                      className={`text-sm ${
                        isDark ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      followers
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-[#3282B8]" />
                    <span
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {profile.following}
                    </span>
                    <span
                      className={`text-sm ${
                        isDark ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      following
                    </span>
                  </div>
                </div>
              </div>
              <motion.a
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] text-white font-semibold shadow-md shadow-[#3282B8]/20 hover:shadow-lg hover:shadow-[#3282B8]/30 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={18} />
                Profile
              </motion.a>
            </div>
          </motion.div>
        )}

        {/* Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className={`max-w-4xl mx-auto mb-12 p-6 rounded-2xl border overflow-hidden ${
            isDark
              ? "bg-gray-900/80 border-gray-800"
              : "bg-white/70 border-[#BBE1FA]"
          }`}
        >
          <h3
            className={`text-lg font-bold mb-4 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Contribution Graph
          </h3>
          <img
            src={`https://ghchart.rshah.org/71C9CE/harshpreet284`}
            alt="GitHub contribution graph"
            className="w-full rounded-lg"
            loading="lazy"
          />
        </motion.div>

        {/* Recent Repos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          <h3
            className={`text-xl font-bold text-center mb-8 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Recent Repositories
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, i) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                className={`group p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "bg-gray-900/60 border-gray-800 hover:border-[#3282B8]/40 hover:shadow-lg hover:shadow-[#3282B8]/5"
                    : "bg-white/80 border-[#BBE1FA] hover:border-[#3282B8]/50 hover:shadow-lg hover:shadow-[#3282B8]/10"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4
                    className={`font-semibold group-hover:text-[#3282B8] transition-colors truncate flex-1 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {repo.name}
                  </h4>
                  <ExternalLink
                    size={14}
                    className="text-gray-400 group-hover:text-[#3282B8] transition-colors flex-shrink-0 ml-2"
                  />
                </div>
                <p
                  className={`text-sm mb-4 line-clamp-2 ${
                    isDark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {repo.description || "No description available"}
                </p>
                <div className="flex items-center gap-4">
                  {repo.language && (
                    <span className="flex items-center gap-2 text-xs">
                      <span className="w-2 h-2 rounded-full bg-[#3282B8]" />
                      <span
                        className={isDark ? "text-gray-400" : "text-gray-500"}
                      >
                        {repo.language}
                      </span>
                    </span>
                  )}
                  <span
                    className={`flex items-center gap-1 text-xs ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    <Star size={12} />
                    {repo.stargazers_count}
                  </span>
                  <span
                    className={`flex items-center gap-1 text-xs ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    <GitFork size={12} />
                    {repo.forks_count}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
