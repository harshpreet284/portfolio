import { motion } from "framer-motion";
import { Mail, Heart, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "../components/Icons";
import { socialLinks, navLinks } from "../data/portfolio";

export default function Footer({ isDark }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={`relative pt-16 pb-8 ${
        isDark
          ? "bg-[#1B262C] border-t border-gray-800"
          : "bg-[#BBE1FA] border-t border-[#BBE1FA]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className={`text-2xl font-bold ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
                {"<"}
              </span>
              Harshpreet
              <span className="bg-gradient-to-r from-[#3282B8] to-[#BBE1FA] bg-clip-text text-transparent">
                {" />"}
              </span>
            </a>
            <p
              className={`mt-4 text-sm leading-relaxed max-w-sm ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Software Engineer & Frontend Developer passionate about building
              modern web applications and exploring emerging technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                isDark ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector(link.href)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`text-sm py-1 transition-colors hover:text-[#3282B8] ${
                    isDark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4
              className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                isDark ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    isDark
                      ? "bg-gray-800 text-gray-400 hover:bg-[#3282B8]/10 hover:text-[#3282B8]"
                      : "bg-white text-gray-500 hover:bg-[#3282B8]/10 hover:text-[#3282B8] shadow-sm"
                  }`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={link.label}
                >
                  <link.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className={`h-px mb-8 ${
            isDark ? "bg-gray-800" : "bg-[#BBE1FA]"
          }`}
        />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            © {new Date().getFullYear()} Harshpreet Singh. Built with{" "}
            <Heart size={12} className="inline text-red-400 mx-0.5" /> using
            React
          </p>

          <motion.button
            onClick={scrollToTop}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              isDark
                ? "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
                : "bg-white text-gray-500 hover:bg-[#3282B8]/10 hover:text-[#3282B8] shadow-sm"
            }`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={14} />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
