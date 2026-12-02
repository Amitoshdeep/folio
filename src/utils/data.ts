import { Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import type { Experience, Project } from "@/types/global";

export const socials = [
  { 
    name: "Github",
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
    href: "https://github.com/Amitoshdeep",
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