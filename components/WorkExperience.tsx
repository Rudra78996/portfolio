import React from "react";

interface WorkExperienceItem {
  startDate: string;
  endDate?: string;
  companyName: string;
  companyLogo?: string;
  jobTitle: string;
  description: string[];
  companyLink?: string;
}

const workExperienceData: WorkExperienceItem[] = [
  {
    startDate: "Aug 2025",
    endDate: "Nov 2025",
    companyName: "FoundingLabs",
    jobTitle: "Full Stack Developer Intern",
    description: [
      "Developed a React Native app that automated workflows for 150+ users, reducing manual effort by 20%.",
      "Engineered high-performance REST APIs using Node.js and PostgreSQL, improving data processing efficiency by 30%.",
      "Integrated ML models to automate data tasks, increasing prediction accuracy by 25%.",
      "Containerized services with Docker, standardizing environments and reducing deployment issues by 40%."
    ],
  },
  {
    startDate: "Aug 2025",
    endDate: "Sep 2025",
    companyName: "Amazon MLSS'25",
    jobTitle: "Amazon ML Summer School Mentee",
    description: [
      "Completed Amazon ML Summer School 2025, covering core ML topics such as Supervised and Unsupervised Learning, Deep Neural Networks, Dimensionality Reduction, and Sequential Learning.",
      "Explored advanced concepts including Generative AI, LLMs, Causal Inference, and Reinforcement Learning through expert-led sessions.",
    ],
  },
];

const WorkExperience: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 w-full -z-10">
      <h1 className="text-2xl font-bold">Work Experience</h1>

      <ol className="relative border-s border-gray-200 dark:border-gray-700">
        {workExperienceData.map((item, index) => (
          <li
            key={index}
            className={`mb-10 ms-4 ${
              index === workExperienceData.length - 1 ? "mb-0" : ""
            }`}
          >
            <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
            <time className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
              {item.startDate} - {item.endDate || "Present"}
            </time>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {item.jobTitle}
            </h3>
            <p className="mb-2">{item.companyName}</p>
            <div className="mb-4 text-base font-normal text-gray-700 dark:text-gray-400">
              <ul className="list-disc ml-5">
                {item.description.map((desc, index) => (
                  <li key={index}>{desc}</li>
                ))}
              </ul>
            </div>
            {item.companyLink && (
              <a
                href={item.companyLink}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 hover:text-blue-700 focus:ring-4 focus:outline-none focus:ring-gray-100 focus:text-blue-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-gray-700"
              >
                Learn more{" "}
                <svg
                  className="w-3 h-3 ms-2 rtl:rotate-180"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 5h12m0 0L9 1m4 4L9 9"
                  />
                </svg>
              </a>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default WorkExperience;
