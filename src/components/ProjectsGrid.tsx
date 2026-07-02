"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SiGithub } from "react-icons/si";
import {
  type TechIcon,
  type TechKey,
  type TechItem,
  type Project,
  iconMap,
  techNames,
  projectsData,
} from "@/data/projectsData";

export const ProjectCard = ({ project }: { project: Project }) => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <div className="flex flex-col w-full h-full rounded-lg border border-black/10 dark:border-white/10 bg-zinc-50/20 dark:bg-zinc-950/20 overflow-hidden transition-all duration-300 hover:border-black/20 dark:hover:border-white/20">
      {/* Media Player Container (Autoplay Video or Image) */}
      <div className="relative w-full aspect-video bg-black border-b border-black/10 dark:border-white/10">
        {project.video ? (
          <video
            src={project.video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="relative w-full h-full">
            <Image
              src={project.src}
              alt={project.title}
              fill
              sizes="(min-width: 768px) 30vw, 90vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      {/* Info Content */}
      <div className="p-4 flex flex-col flex-grow gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-[16px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight leading-none">
            {project.title}
          </h3>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>

        {/* Description - aligned via min-height for uniform layout */}
        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed pr-2 min-h-[5.5em]">
          {project.description}
        </p>

        {/* Tech Badges */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {project.tech.map((item) => {
            const key = typeof item === "string" ? item : item.label;
            const isIconItem = typeof item === "string";
            const tooltipText = isIconItem ? techNames[item] : item.tooltip || item.label;
            const uniqueId = `${project.title}-${key}`;

            return (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setHoveredTech(uniqueId)}
                onMouseLeave={() => setHoveredTech(null)}
              >
                {isIconItem ? (
                  (() => {
                    const TechIcon = iconMap[item];
                    return <TechIcon className="w-4 h-4 text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors cursor-help" />;
                  })()
                ) : (
                  <span className="px-1.5 py-0.5 rounded border border-black/10 dark:border-white/10 text-[9px] font-semibold text-zinc-500 dark:text-zinc-400 leading-none">
                    {item.label}
                  </span>
                )}
                <AnimatePresence>
                  {hoveredTech === uniqueId && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
                    >
                      <div className="bg-zinc-800 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 text-[10px] px-2 py-0.5 rounded shadow-xl whitespace-nowrap font-medium">
                        {tooltipText}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Direct Buttons/Links */}
        <div className="flex items-center gap-2 mt-auto pt-3 border-t border-black/10 dark:border-white/10">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-3 py-1.5 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 text-[12px] font-semibold transition-all"
          >
            <SiGithub className="w-3.5 h-3.5 mr-1.5" />
            Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 text-[12px] font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all ml-auto"
          >
            View Live
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export function ProjectsGrid() {
  return (
    <div className="flex flex-col relative z-10 w-full">
      {/* Grid container with uniform card sizing */}
      <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6 pb-2">
        {projectsData.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}
