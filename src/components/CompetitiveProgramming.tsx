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
      <div className="flex flex-col gap-3.5 p-4 rounded-lg border border-black/10 dark:border-white/10 bg-zinc-50/20 dark:bg-zinc-950/20">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
          <span className="text-[10px] font-bold tracking-[0.15em] text-zinc-400 dark:text-zinc-600 uppercase font-mono">
            Key Contests & Achievements
          </span>
        </div>

        <ul className="flex flex-col gap-2.5 text-[13px] text-zinc-600 dark:text-zinc-300 leading-relaxed pl-1.5">
          <li className="flex gap-2 items-start">
            <span className="text-zinc-400 dark:text-zinc-600 select-none font-mono mt-0.5">01/</span>
            <span>
              <strong>ACM-ICPC Regionals 2025</strong> — Qualified and competed as a regional finalist.
            </span>
          </li>
          <li className="flex gap-2 items-start">
            <span className="text-zinc-400 dark:text-zinc-600 select-none font-mono mt-0.5">02/</span>
            <span>
              <strong>LeetCode Guardian</strong> (Max Rating: <strong>2160</strong>) — Ranked in the top 1.5% globally with over <strong>1,200</strong> problems solved.
            </span>
          </li>
          <li className="flex gap-2 items-start">
            <span className="text-zinc-400 dark:text-zinc-600 select-none font-mono mt-0.5">03/</span>
            <span>
              <strong>Codeforces Specialist</strong> (Max Rating: <strong>1450+</strong>) — Active competitor in weekly virtual and live rounds.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
