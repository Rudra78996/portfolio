"use client";

import React from "react";
import Image from "next/image";

const competitiveProfiles = [
  {
    name: "LeetCode",
    handle: "Rudra_Pratap_Singh_",
    url: "https://leetcode.com/u/Rudra_Pratap_Singh_/",
    icon: "/icons/leetcode.svg",
  },
  {
    name: "Codeforces",
    handle: "Rudra452",
    url: "https://codeforces.com/profile/Rudra452",
    icon: "/icons/codeforces.png",
  },
  {
    name: "CodeChef",
    handle: "rudra_50",
    url: "https://www.codechef.com/users/rudra_50",
    icon: "/icons/codechef.png",
  },
  {
    name: "GFG",
    handle: "rudra5ujfv",
    url: "https://www.geeksforgeeks.org/profile/rudra5ujfv",
    icon: "/icons/gfg.svg",
  },
];

export function CompetitiveProgramming() {
  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Profiles Grid - Sleek Horizontal Layout */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 w-full">
        {competitiveProfiles.map((profile, index) => (
          <a
            key={index}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-3 py-2.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-[#0a0a0a]/50 dark:hover:bg-[#121214] border border-black/30 dark:border-white/[0.15] rounded-[6px] transition-colors duration-200"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 overflow-hidden p-1.5 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={profile.icon}
                alt={profile.name}
                width={20}
                height={20}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[13px] font-bold text-zinc-800 dark:text-zinc-200 leading-tight">
                {profile.name}
              </span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono truncate font-medium">
                {profile.handle}
              </span>
            </div>
            <svg
              viewBox="0 0 24 24"
              className="w-3 h-3 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 ml-auto shrink-0 transition-colors"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        ))}
      </div>

      {/* Highlights List */}
      <div className="relative flex flex-col">
        <div
          className="absolute left-[-100vw] right-[-100vw] top-0 h-0 border-t border-black/30 dark:border-white/[0.15] pointer-events-none"
          style={{
            maskImage: "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
            WebkitMaskImage: "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
          }}
        />
        <div className="absolute top-0 -left-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
        <div className="absolute top-0 -right-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />

        <div className="flex items-center gap-2 py-3">
          <span className="w-1.5 h-1.5 bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-bold tracking-[0.15em] text-zinc-400 dark:text-zinc-600 uppercase font-mono">
            Key Contests & Achievements
          </span>
        </div>

        <ul className="flex flex-col text-[13px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
          <li className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-black/10 py-3 dark:border-white/10">
            <span className="text-zinc-400 dark:text-zinc-600 select-none font-mono">01/</span>
            <span className="min-w-0">
              <strong>ACM-ICPC Regionals 2025</strong> — Qualified and competed as a regional finalist.
            </span>
          </li>
          <li className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-black/10 py-3 dark:border-white/10">
            <span className="text-zinc-400 dark:text-zinc-600 select-none font-mono">02/</span>
            <span className="min-w-0">
              <strong>LeetCode Guardian</strong> (Max Rating: <strong>2160</strong>) — Ranked in the top 1.5% globally with over <strong>1,200</strong> problems solved.
            </span>
          </li>
          <li className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-b border-black/10 py-3 dark:border-white/10">
            <span className="text-zinc-400 dark:text-zinc-600 select-none font-mono">03/</span>
            <span className="min-w-0">
              <strong>Codeforces Specialist</strong> (Max Rating: <strong>1450+</strong>) — Active competitor in weekly virtual and live rounds.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
