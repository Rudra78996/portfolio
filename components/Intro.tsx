import Image from "next/image";
import ProfilePic from "@/app/images/rpx_.png";

export default function Intro() {
  return (
    <div className="w-full flex flex-col-reverse lg:flex-row gap-14 justify-between items-center -z-10">
      <div className="flex flex-col gap-2 w-full lg:w-4/5">
        <h1 className="text-4xl font-bold mb-4">Hi I&apos;m Rudra.</h1>
        <p className="text-base text-gray-800 dark:text-gray-300">
          I enjoy algorithms a bit too much and automate tasks just so I never have to do them again.
          I’m a full-stack developer who loves designing scalable systems and solving problems that look impossible until they suddenly aren’t.
        </p>
      </div>
      <div className="flex items-center justify-center md:mb-0">
        <Image
          src={ProfilePic}
          alt="Rudra"
          width={160}
          height={160}
          className="border-2 border-gray-100 rounded-full object-cover"
        />
      </div>
    </div>
  );
}
