"use client";

import React, { useState } from "react";
import Image from "next/image";

type EducationData = {
  school: string;
  degree: string;
  dates: string;
  location: string;
  src: string;
  imageFit?: "contain" | "cover";
  imageZoom?: number;
  description: string;
};

const education: EducationData[] = [
  {
    school: "Indian Institute of Information Technology Tiruchirappalli",
    degree: "BTech. in Electronics and Communication Engineering",
    dates: "Aug 2023 - Present",
    location: "Trichy, Tamil Nadu",
    src: "/icons/iiitt.svg",
    imageFit: "contain",
    imageZoom: 1,
    description: "Focusing on embedded systems, communications, algorithms, and digital design.",
  },
  {
    school: "Royal Kids' Convent",
    degree: "Mathematics (PCM)",
    dates: "2019 - 2022",
    location: "Raj Nandgaon, Chhattisgarh",
    src: "/icons/rkc.svg",
    imageFit: "contain",
    imageZoom: 1,
    description: "Completed secondary education focusing on Physics, Chemistry, and Mathematics.",
  },
];

export function EducationList() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="block">
      {education.map((item, idx) => {
        const isOpen = openIdx === idx;
        const isLast = idx === education.length - 1;

        return (
          <div key={idx} className="group relative">
            {!isLast && (
              <div
                className="absolute bottom-0 left-[-16px] right-[-16px] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none z-10"
                style={{
                  maskImage:
                    "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
                  WebkitMaskImage:
                    "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
                }}
              />
            )}

            {isLast && (
              <>
                <div
                  className="absolute bottom-0 left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none z-10"
                  style={{
                    maskImage:
                      "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
                    WebkitMaskImage:
                      "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
                  }}
                />
                <div className="absolute bottom-0 -left-4 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
                <div className="absolute bottom-0 -right-4 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
              </>
            )}

            <div
              className="flex flex-col items-start gap-2.5 py-3.5 px-4 -mx-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/20 transition-colors cursor-pointer relative z-20 rounded-lg sm:gap-3 sm:py-4 2xl:flex-row 2xl:items-center 2xl:justify-between"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              <div className="flex items-center gap-3 w-full 2xl:w-auto">
                <div className="relative p-[2px] rounded-[5px] border border-black/15 dark:border-white/10 bg-white dark:bg-zinc-950 shrink-0">
                  <div className="relative w-9 h-9 overflow-hidden rounded-[3px] flex items-center justify-center">
                    <Image
                      src={item.src}
                      alt={item.school}
                      width={36}
                      height={36}
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="flex flex-col min-w-0">
                  <h3 className="text-[14px] font-semibold text-zinc-800 dark:text-zinc-200 tracking-tight leading-tight truncate">
                    {item.school}
                  </h3>
                  <span className="text-[12px] text-zinc-500 dark:text-zinc-400 font-medium truncate mt-0.5">
                    {item.degree}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between w-full 2xl:w-auto 2xl:justify-end gap-4 pl-12 2xl:pl-0">
                <div className="flex flex-col items-start 2xl:items-end shrink-0">
                  <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 font-mono tracking-tight leading-none">
                    {item.dates}
                  </span>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono mt-1 leading-none">
                    {item.location}
                  </span>
                </div>

                <svg
                  viewBox="0 0 24 24"
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${
                    isOpen ? "rotate-90" : "rotate-0"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </div>
            </div>

            {isOpen && (
              <div className="px-4 pb-4 -mt-1 text-[13px] text-zinc-600 dark:text-zinc-300 leading-relaxed relative z-20">
                <p>{item.description}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
