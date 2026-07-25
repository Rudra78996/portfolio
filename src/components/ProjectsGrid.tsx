"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SiGithub } from "react-icons/si";
import {
  type Project,
  iconMap,
  techNames,
  projectsData,
} from "@/data/projectsData";

export const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <article className="flex h-full flex-col gap-4 border-t border-black/10 py-5 transition-colors hover:bg-zinc-950/[0.015] dark:border-white/10 dark:hover:bg-white/[0.02]">
      <div className="relative aspect-video overflow-hidden rounded-[6px] border border-black/10 bg-black dark:border-white/10">
        {project.video ? (
          <video
            src={project.video}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-90 transition-opacity duration-300 hover:opacity-100"
          />
        ) : (
          <Image
            src={project.src}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 20vw, 90vw"
            className="object-cover opacity-90 transition-opacity duration-300 hover:opacity-100"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="font-mono text-[10px] font-medium text-zinc-400 dark:text-zinc-600">
              {String(index + 1).padStart(2, "0")}/
            </span>
            <h3 className="mt-1 text-[16px] font-bold leading-none tracking-tight text-zinc-900 dark:text-zinc-100">
              {project.title}
            </h3>
          </div>
          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 border border-emerald-500/20 bg-emerald-500/5 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="h-1 w-1 bg-emerald-500" />
            Live
          </span>
        </div>

        <p className="min-h-[6.25rem] text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
          {project.description}
        </p>

        <div className="flex min-h-10 flex-wrap items-center gap-2.5">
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
                    return <TechIcon className="h-4 w-4 cursor-help text-zinc-400 transition-colors hover:text-zinc-300 dark:text-zinc-500 dark:hover:text-zinc-300" />;
                  })()
                ) : (
                  <span className="border border-black/10 px-1.5 py-0.5 text-[9px] font-semibold leading-none text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                    {item.label}
                  </span>
                )}
                <AnimatePresence>
                  {hoveredTech === uniqueId && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute -top-7 left-1/2 z-50 -translate-x-1/2 pointer-events-none"
                    >
                      <div className="whitespace-nowrap bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-900 shadow-xl shadow-black/30">
                        {tooltipText}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-white/10 px-3 py-1.5 text-[12px] font-semibold text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
          >
            <SiGithub className="mr-1.5 h-3.5 w-3.5" />
            Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 bg-zinc-100 px-3 py-1.5 text-[12px] font-semibold text-zinc-900 transition-colors hover:bg-zinc-200"
          >
            View Live
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
};

export function ProjectsGrid() {
  const visibleProjects = projectsData.slice(0, 4);
  const hasMore = projectsData.length > 4;

  return (
    <div className="flex w-full flex-col items-center">
      <div className="grid w-full grid-cols-1 gap-x-6 md:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>

      {hasMore && (
        <div className="py-4 px-4 -mx-4 flex justify-center relative hover:bg-zinc-50 dark:hover:bg-zinc-900/20 transition-colors cursor-pointer rounded-b-lg mt-0 w-full">
          <Link href="/projects" className="relative group block mt-0">
            <div className="absolute -inset-[5px] border border-black/5 dark:border-white/5 rounded-[11px] pointer-events-none transition-colors duration-300 group-hover:border-black/10 dark:group-hover:border-white/10" />
            <div className="relative flex items-center gap-1.5 px-4 py-2 bg-zinc-50 hover:bg-zinc-100 dark:bg-[#09090b] dark:hover:bg-[#121214] text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-[6px] text-[13px] font-medium transition-all duration-300 border border-black/5 dark:border-white/5 shadow-sm shadow-black/20 dark:shadow-lg dark:shadow-black/80">
              View All
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}
