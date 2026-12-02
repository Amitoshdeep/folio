import { Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import type { Blog, Experience, Project } from "@/types/global";

export const socials = [
  { 
    name: "GitHub",
    href: "https://github.com/Amitoshdeep",
    icon: FaGithub,
  },
  { 
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/amitoshdeep/",
    icon: FaLinkedin,
  },
  { 
    name: "Instagram",
    href: "https://www.instagram.com/amitosh.__",
    icon: FaInstagram,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@luv2lag",
    icon: FaYoutube,
  },
  { 
    name: "Mail",
    href: "mailto:amitosh1999@gmail.com",
    icon: Mail,
  },
]

export const experiences: Experience[] = [
  {
    id: "1",
    company: "TechArch Softwares",
    role: "Backend Engineer",
    employmentType: "Internship",
    logo: "/companies/techarch.png",
    website: "https://techarchsoftwares.com/",
    startDate: "2026-10-01",
    endDate: null,
  },
];

export const projects: Project[] = [
  {
    id: "1",
    name: "Porto",
    description:
      "A lightweight CLI utility to inspect, manage and free occupied TCP ports.",
    technologies: ["Python", "Typer", "Rich", "psutil"],
    github: "https://github.com/Amitoshdeep/porto",
    featured: true,
  },
];

export const blogs: Blog[] = [
  {
    id: "1",
    title: "Building Porto",
    slug: "building-porto",
    description:
      "Building a lightweight CLI utility to manage TCP ports with Python.",
    content: "",
    publishedAt: "2026-12-02",
    readingTime: 5,
    published: true,
  },
  {
    id: "2",
    title: "A Little Corner of the Internet",
    slug: "building-folio",
    description:
      "Why I decided to build my own personal website and content management system.",
    content: "",
    publishedAt: "2026-12-01",
    readingTime: 4,
    published: true,
  },
];