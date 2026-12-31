"use client";

import { useState } from "react";
import Image from "next/image";
import { FileText, ExternalLink, Layers } from "lucide-react";
import CheckIcon from "@/assets/icons/check-circle.svg";
import ArrowUpIcon from "@/assets/icons/arrow-up-right.svg";
import { SectionHeader } from "./SectionHeader";
import { Card, AppButton, PillBadge, AppModal } from "@/components";
import retrorift from "@/assets/images/retrorift.png";
import cque from "@/assets/images/cque.png";
import haleon from "@/assets/images/haleon.png";
import shopcart from "@/assets/images/shopcart.png";
import sbg from "@/assets/images/sbg.png";
import notekeeper from "@/assets/images/notekeeper.png";
import cookio from "@/assets/images/cookio.png";

const portfolioProjects = [
  {
    company: "Spritle Software",
    year: "2024",
    title: "Haleon",
    results: [
      { title: "Developed the frontend for Haleon's e-commerce platform with brands like Eno, Iodex, and Centrum." },
      { title: "Built admin features for product management, order tracking, and user management." },
      { title: "Integrated modern web technologies for an interactive, dynamic user experience." },
    ],
    link: "https://haleon-test.spritle.com/products",
    image: haleon,
    techStack: ["HTML", "CSS", "Bootstrap", "Javascript", "Ruby on Rails", "Spree"],
  },
  {
    company: "Spritle Software",
    year: "2024",
    title: "CQUE.AI",
    results: [
      { title: "Created a professional portfolio site with modern design principles and smooth navigation." },
      { title: "Implemented interactive JavaScript for dynamic and engaging browsing experience." },
      { title: "Deployed the site with Vercel to optimize performance and ensure device compatibility." },
    ],
    link: "https://cque-archie.vercel.app/",
    image: cque,
    techStack: ["React.js", "Tailwind CSS", "Magic UI"],
  },
  {
    company: "Spritle Software",
    year: "2024",
    title: "SBG - Teknomaju",
    results: [
      { title: "Built a responsive, user-centric interface to serve diverse audiences across devices." },
      { title: "Integrated AI and cloud-native solutions to highlight the company's DevOps offerings." },
      { title: "Implemented business-driven features to enhance user engagement with detailed service exploration." },
    ],
    link: "https://teknomaju.my/",
    image: sbg,
    techStack: ["HTML", "CSS", "Bootstrap", "Javascript"],
  },
  {
    company: "Personal Project",
    year: "2024",
    title: "RetroRift - Where Gaming Nostalgia Meets Modern Excitement!",
    results: [
      { title: "Brought together a diverse game library, live events, and exclusive content for gamers." },
      { title: "Blended retro nostalgia with modern trends in a user-friendly interface for easy navigation." },
      { title: "Built a vibrant community experience to unite gamers in an engaging and exciting platform." },
    ],
    link: "https://retrorift-gaming-paradise.netlify.app/",
    image: retrorift,
    techStack: ["React", "React-Redux", "RAWG API"],
  },
  {
    company: "Personal Project",
    year: "2023",
    title: "Shop Cart - Where Every Click Unveils a Seamless Shopping Experience.",
    results: [
      { title: "Developed Shop Cart with React and Firebase for secure user authentication and smooth shopping." },
      { title: "Created a responsive design with collaborative wishlists and a streamlined checkout process." },
      { title: "Used intuitive interfaces to deliver an enhanced online shopping experience with modern technology." },
    ],
    link: "https://shopcart-ecommerce-project.netlify.app/",
    image: shopcart,
    techStack: ["React.js", "Bootstrap", "Firebase"],
  },
  {
    company: "Personal Project",
    year: "2023",
    title: "Note Keeper - CRUD Operations in JavaScript",
    results: [
      { title: "Developed a JavaScript app that allows users to create, read, update, and delete notes." },
      { title: "Styled the app with CSS to create a visually appealing and user-friendly interface." },
      { title: "Demonstrated JavaScript skills with a fully functional CRUD application for note management." },
    ],
    link: "https://notekeeper-dailynotes.netlify.app/",
    image: notekeeper,
    techStack: ["HTML", "CSS", "Javascript"],
  },
  {
    company: "Personal Project",
    year: "2023",
    title: "Cook.io",
    results: [
      { title: "Showcased skills in HTML, CSS, JavaScript, and Edamam API to build a recipe discovery platform." },
      { title: "Integrated the Edamam API for interactive recipe searches, filtering, and shopping list creation." },
      { title: "Planned future features, including user accounts, for a more personalized and advanced experience." },
    ],
    link: "https://cookio-recipehub.netlify.app/",
    image: cookio,
    techStack: ["HTML", "CSS", "Javascript", "Edamam API"],
  },
];

// Color-coded badge styles matching Timeline & AI Workflow section pills
const techColors = [
  { style: "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400" },
  { style: "bg-cyan-500/10 border border-cyan-500/25 text-cyan-400" },
  { style: "bg-purple-500/10 border border-purple-500/25 text-purple-400" },
  { style: "bg-amber-500/10 border border-amber-500/25 text-amber-400" },
];

type PortfolioProject = (typeof portfolioProjects)[number];

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <section id="projects" className="pb-16">
      <div className="container">
        <SectionHeader
          eyebrow="Real-World Impact"
          title="Showcasing My Featured Projects"
          description="Discover how I bring ideas to life, creating seamless and transformative digital experiences."
        />

        <div className="mt-10 md:mt-20 flex flex-col gap-14">
          {portfolioProjects.map((project, projectIndex) => (
            <Card
              className="px-8 pb-0 pt-8 md:pt-12 md:px-10 lg:pt-16 lg:px-20 sticky"
              key={project.title}
              style={{
                top: `calc(64px + ${projectIndex * 40}px)`,
              }}
            >
              <div className="lg:grid lg:grid-cols-2 lg:gap-20">
                <div className="lg:pb-16">
                  <div className="flex justify-between">
                    <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex gap-2 font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
                      <span>{project.company}</span>
                      <span>&bull;</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl md:mt-5">{project.title}</h3>
                  <div className="mt-8 flex flex-col md:flex-row gap-3">
                    <AppButton
                      href={project.link}
                      target="_blank"
                      icon={<ArrowUpIcon className="size-4 shrink-0" />}
                      fullWidthOnMobile
                      className="h-12 px-6 whitespace-nowrap"
                    >
                      View Live Site
                    </AppButton>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="w-full md:w-auto h-12 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Case Study</span>
                    </button>
                  </div>
                  <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />
                  <ul className="flex flex-col gap-4 mt-4">
                    {project.results.map((result, index) => (
                      <li className="flex gap-2 text-md md:text-base text-white/50" key={index}>
                        <CheckIcon className="size-8 md:size-10" />
                        <span>{result.title}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Display using Reusable PillBadge */}
                  <div className="mt-6 flex gap-2 flex-wrap pb-8 lg:pb-0">
                    {project.techStack.map((tech, index) => (
                      <PillBadge key={index} colorIndex={index}>
                        {tech}
                      </PillBadge>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <Image
                    src={project.image}
                    alt={project.title}
                    className="mt-8 -mb-4 md:-mb-0 lg:mt-0 lg:absolute h-full lg:w-auto lg:max-w-none 
               rounded-tr-2xl rounded-br-2xl rounded-tl-2xl"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AppModal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        badgeText={selectedProject?.company}
        badgeDate={selectedProject?.year}
        icon={<Layers className="w-4 h-4 sm:w-5 sm:h-5" />}
        maxWidthClass="max-w-3xl"
        headerActions={
          selectedProject && (
            <a
              href={selectedProject.link}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-gray-950 text-xs font-bold transition"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )
        }
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-gray-950">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 720px"
              />
            </div>

            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 mb-3">
                Key Highlights &amp; Impact
              </h4>
              <ul className="space-y-3">
                {selectedProject.results.map((result, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed"
                  >
                    <CheckIcon className="size-5 shrink-0 mt-0.5 text-emerald-400" />
                    <span>{result.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white/50 mb-3">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech, idx) => (
                  <PillBadge key={idx} colorIndex={idx}>
                    {tech}
                  </PillBadge>
                ))}
              </div>
            </div>

            <div className="sm:hidden pt-2">
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-gray-950 text-sm font-bold transition"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </AppModal>
    </section>
  );
};
