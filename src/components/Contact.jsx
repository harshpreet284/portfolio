import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, Send, CheckCircle } from "lucide-react";
import { Github, Linkedin } from "../components/Icons";
import { contactInfo } from "../data/portfolio";

export default function Contact({ isDark }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/\s/g, "")}`,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "harshpreet284",
      href: contactInfo.github,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "harshpreet284",
      href: contactInfo.linkedin,
    },
  ];

  return (
    <section
      id="contact"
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
            Get In Touch
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold ${
              isDark ? "text-slate-50" : "text-slate-900"
            }`}
          >
            Let's{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3
              className={`text-2xl font-bold mb-4 ${
                isDark ? "text-slate-50" : "text-slate-900"
              }`}
            >
              Let's talk about your ideas
            </h3>
            <p
              className={`mb-8 leading-relaxed ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of something amazing. Feel free to
              reach out!
            </p>

            <div className="space-y-4">
              {contactMethods.map((method, i) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={
                    method.label === "GitHub" || method.label === "LinkedIn"
                      ? "_blank"
                      : undefined
                  }
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 group hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-slate-900 border-slate-700/50 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5"
                      : "bg-slate-50 border-slate-200 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl transition-all duration-300 group-hover:scale-110 bg-blue-500/10 ${
                      isDark ? "text-blue-400" : "text-blue-600"
                    }`}
                  >
                    <method.icon size={20} />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-medium uppercase tracking-wider mb-2 ${
                        isDark ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      {method.label}
                    </p>
                    <p
                      className={`font-semibold ${
                        isDark ? "text-slate-50" : "text-slate-900"
                      }`}
                    >
                      {method.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <form
              onSubmit={handleSubmit}
              className={`p-8 rounded-2xl border ${
                isDark
                  ? "bg-slate-900 border-slate-700/50"
                  : "bg-gradient-to-br from-white to-slate-50 border-slate-200"
              }`}
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="name"
                    className={`block text-sm font-semibold mb-2 ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="John Doe"
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-300 outline-none focus:ring-2 focus:ring-blue-500/20 ${
                      isDark
                        ? "bg-[#0F172A] border-slate-700 text-slate-50 placeholder-slate-500 focus:border-blue-500"
                        : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500"
                    }`}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className={`block text-sm font-semibold mb-2 ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-300 outline-none focus:ring-2 focus:ring-blue-500/20 ${
                      isDark
                        ? "bg-[#0F172A] border-slate-700 text-slate-50 placeholder-slate-500 focus:border-blue-500"
                        : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500"
                    }`}
                  />
                </div>
              </div>
              <div className="mb-6">
                <label
                  htmlFor="message"
                  className={`block text-sm font-semibold mb-2 ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your project..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-300 outline-none resize-none focus:ring-2 focus:ring-blue-500/20 ${
                    isDark
                      ? "bg-[#0F172A] border-slate-700 text-slate-50 placeholder-slate-500 focus:border-blue-500"
                      : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500"
                  }`}
                />
              </div>

              <motion.button
                type="submit"
                disabled={submitted}
                className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-white transition-all duration-300 ${
                  submitted
                    ? "bg-emerald-500 shadow-lg shadow-emerald-500/25"
                    : "bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40"
                }`}
                whileHover={!submitted ? { scale: 1.02, y: -1 } : {}}
                whileTap={!submitted ? { scale: 0.98 } : {}}
              >
                {submitted ? (
                  <>
                    <CheckCircle size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
