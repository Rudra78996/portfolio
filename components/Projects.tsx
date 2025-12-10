import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";

const projectsData = [
  {
    title: "mcpX",
    description:
      "Control the web with AI-powered automation. mcpX provides a seamless bridge between AI applications and your browser through the Model Context Protocol.",
    link: "https://www.mcpx.tech/",
    code: "https://github.com/Rudra78996/mcpX",
    previewVideo: "https://www.mcpx.tech/demo-2.mp4",
    technologies: [
      "MCP",
      "playwright",
      "Chrome Extension",
      "TypeScript",
      "Nextjs",
    ],
  },
  {
    title: "ManimAI",
    description:
      "ManimAI is an AI-powered platform for generating math concept animations automatically, providing an interactive way to understand complex mathematical ideas.",
    link: "https://manim-ai-xi.vercel.app/",
    code: "https://github.com/Rudra78996/ManimAI",
    previewVideo: "https://manim-ai-xi.vercel.app/assets/demo-1-CcWhytm0.mp4",
    technologies: ["Python", "Node.js", "Manim", "Redis", "Reactjs", "Docker"],
  },
  {
    title: "tempmail",
    description:
      "tempmails.today is a free, anonymous, and disposable email address generator built to protect your real inbox from Spam & ads",
    link: "https://www.tempmails.today/",
    code: "https://github.com/Rudra78996/tempmail",
    previewImage: "/videos/740shots_so.png",
    technologies: [
      "SMTP",
      "Nodejs",
      "React",
      "Websocket",
    ],
  },
  {
    title: "ChatHub",
    description:
      "ChatHub is a platform where strangers can connect with each other via video and chat.",
    code: "https://github.com/Rudra78996/ChatHub",
    link: "https://chat-hub-one.vercel.app/",
    previewImage: "/videos/chathub.png",
    technologies: [
      "Web RTC",
      "Websocket",
      "MongoDB",
      "Express",
      "Node.js",
      "Tailwind CSS",
    ],
  },
];

function Projects() {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h1 className="text-2xl font-bold">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projectsData.map((project, index) => (
          <div
            key={index}
            className="flex flex-col border rounded-md dark:border-gray-700"
          >
            <div className="relative w-full aspect-video">
              {project.previewVideo ? (
                <video
                  src={project.previewVideo}
                  autoPlay
                  muted
                  loop
                  className="w-full h-full rounded-t-md object-cover"
                />
              ) : (
                <Image
                  src={project.previewImage!}
                  alt="Project demo"
                  fill
                  className="rounded-t-md object-cover"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              )}
            </div>
            <div className="flex flex-col gap-3 p-4 grow">
              <h2 className="text-xl font-bold">{project.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-[4px]">
                {project.technologies.map((technology, index) => (
                  <span
                    key={index}
                    className="bg-slate-100 text-gray-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 mt-auto">
                <Link href={project.link} target="_blank">
                  <Button variant="default">View</Button>
                </Link>
                <Link href={project.code} target="_blank">
                  <Button variant="outline">Code</Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
