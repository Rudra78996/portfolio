import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";

const competitiveProfiles = [
  {
    name: "LeetCode",
    handle: "Rudra_Pratap_Singh_",
    url: "https://leetcode.com/u/Rudra_Pratap_Singh_/",
    badgeBg: "bg-amber-100 dark:bg-amber-900/40",
    badgeText: "text-amber-700 dark:text-amber-200",
    initials: "LC",
    icon: "/icons/leetcode.svg",
  },
  {
    name: "Codeforces",
    handle: "Rudra452",
    url: "https://codeforces.com/profile/Rudra452",
    badgeBg: "bg-sky-100 dark:bg-sky-900/40",
    badgeText: "text-sky-700 dark:text-sky-200",
    initials: "CF",
    icon: "/icons/codeforces.png",
  },
  {
    name: "CodeChef",
    handle: "rudra_50",
    url: "https://www.codechef.com/users/rudra_50",
    badgeBg: "bg-emerald-100 dark:bg-emerald-900/40",
    badgeText: "text-emerald-700 dark:text-emerald-200",
    initials: "CC",
    icon: "/icons/codechef.png",
  },
  {
    name: "GFG",
    handle: "rudra5ujfv",
    url: "https://www.geeksforgeeks.org/profile/rudra5ujfv",
    badgeBg: "bg-purple-100 dark:bg-purple-900/40",
    badgeText: "text-purple-700 dark:text-purple-200",
    initials: "GFG",
    icon: "/icons/gfg.svg",
  },
];

function CompetitiveProgramming() {
  return (
    <section className="flex flex-col gap-5 w-full">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Competitive Programming</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl">
          I regularly solve problems and participate in contests to sharpen my
          problem-solving and algorithmic thinking.
        </p>
      </div>

      <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
        {competitiveProfiles.map((profile) => (
          <Link
            key={profile.name}
            href={profile.url}
            target="_blank"
            className="group rounded-lg border border-gray-200/70 dark:border-gray-800/80 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-sm p-4 flex flex-col items-center gap-3 transition-colors hover:border-gray-300 dark:hover:border-gray-700"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-xs font-semibold overflow-hidden ${profile.badgeBg} ${profile.badgeText}`}
            >
              {profile.icon ? (
                <Image
                  src={profile.icon}
                  alt={`${profile.name} icon`}
                  width={28}
                  height={28}
                  className="object-contain"
                />
              ) : (
                profile.initials
              )}
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-sm font-medium">{profile.name}</span>
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {profile.handle}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-gray-600 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white mt-auto"
            >
              View
            </Button>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CompetitiveProgramming;
