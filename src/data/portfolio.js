import {
  Code2,
  Layout,
  Database,
  Wrench,
  GraduationCap,
  Award,
  Mail,
  Phone,
  ExternalLink,
  BookOpen,
  Search,
  Bookmark,
} from "lucide-react";
import { Github, Linkedin } from "../components/Icons";
import githubFinderImg from "../assets/githubfinder.png";
import pasteAppImg from "../assets/pasteapp.png";
import studySyncImg from "../assets/studysync.png";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    category: "Languages",
    icon: Code2,
    items: ["Java", "JavaScript"],
  },
  {
    category: "Frontend",
    icon: Layout,
    items: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    category: "Core CS Subjects",
    icon: Database,
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    category: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const projects = [
  {
    title: "GitHub User Explorer",
    subtitle: "with Repository Insights",
    description:
      "Search GitHub users using the GitHub API, view detailed profiles and repositories with an elegant and responsive UI.",
    tech: ["React", "Tailwind CSS", "GitHub API"],
    github: "https://github.com/harshpreet284",
    icon: Search,
    image: githubFinderImg,
    features: [
      "Search GitHub users using GitHub API",
      "View profiles and repositories",
      "Built with React and Tailwind CSS",
    ],
    category: "frontend",
  },
  {
    title: "Paste Manager",
    subtitle: "Clipboard Management App",
    description:
      "A full-featured paste management application with create, edit, delete, and search capabilities with persistent local storage.",
    tech: ["React", "React Router", "LocalStorage"],
    github: "https://github.com/harshpreet284",
    icon: BookOpen,
    image: pasteAppImg,
    features: [
      "Create, edit, delete, and search pastes",
      "Local storage persistence",
      "React Router navigation",
    ],
    category: "frontend",
  },
  {
    title: "StudySync",
    subtitle: "Smart Learning Platform",
    description:
      "An intelligent learning platform to browse and search courses, bookmark favorites, and manage your learning journey efficiently.",
    tech: ["React", "Tailwind CSS", "React Router"],
    github: "https://github.com/harshpreet284",
    icon: Bookmark,
    image: studySyncImg,
    features: [
      "Browse and search courses",
      "Bookmark favorite courses",
      "Built with React, Tailwind CSS, React Router",
    ],
    category: "frontend",
  },
];

export const education = [
  {
    degree: "B.Tech CSE",
    institution: "Shri Ramswaroop Memorial College Of Engineering & Management",
    year: "2023 – 2027",
    score: "CGPA: 8.09",
    icon: GraduationCap,
  },
  {
    degree: "Class XII (ISC)",
    institution: "City Montessori School",
    year: "2023",
    score: "89.75%",
    icon: GraduationCap,
  },
  {
    degree: "Class X (ICSE)",
    institution: "City Montessori School",
    year: "2021",
    score: "96.20%",
    icon: GraduationCap,
  },
];

export const certifications = [
  {
    title: "HTML, CSS, JavaScript, React",
    provider: "Udemy",
    icon: Award,
  },
  {
    title: "Tailwind CSS",
    provider: "Udemy",
    icon: Award,
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    provider: "Oracle",
    icon: Award,
  },
];

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/harshpreet284",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/harshpreet284",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:harshpreetsingh2643@gmail.com",
    icon: Mail,
  },
];

export const contactInfo = {
  email: "harshpreetsingh2643@gmail.com",
  phone: "+91 9653051361",
  github: "https://github.com/harshpreet284",
  linkedin: "https://linkedin.com/in/harshpreet284",
};

export const stats = [
  { label: "Projects Built", value: 3 },
  { label: "Technologies", value: 10 },
  { label: "CGPA", value: 8.09 },
  { label: "Certifications", value: 3 },
];
