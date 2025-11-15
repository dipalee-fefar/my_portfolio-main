import { Github, Circle } from "lucide-react";
import FadeInOnScroll from "./FadeInOnScroll";

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-[10vh] m-0 md:m-8 lg:m-16 p-4 min-h-screen"
    >
      <div className="flex items-center gap-3 mb-5">
        <h2 className="min-w-36 text-blue-500 dark:text-blue-400 text-2xl font-bold ">
          My Projects
        </h2>
        <span className="flex items-center w-full text-blue-500 dark:text-blue-400">
          <Circle size={12} className=" fill-blue-500 fill:text-blue-400" />
          <hr className="w-full " />
        </span>
      </div>
      <div className="flex flex-col items-center gap-5">
        <FadeInOnScroll delay={0.1}>
          <div className="w-full flex gap-5 flex-col md:flex-row-reverse bg-gray-500/5 p-5 rounded-xl border border-black/5 dark:border-white/5">
            <div className="w-full max-w-90 h-50 md:h-auto bg-gray-800 relative rounded-lg overflow-hidden">
              <img src="/images/p2.jpg" />
            </div>
            <div className="w-full md:w-6/9">
              <h3 className="text-lg font-semibold text-purple-500 dark:text-yellow-200">
                AI Virtual Psychiatrist
              </h3>
              <p className="my-3 text-justify tracking-[0.5px]">
                Created an AI-based virtual psychiatrist using FastAPI, React,
                and CrewAI. Built a multi-agent AI chatbot with conversational
                memory stored in MongoDB and emotion analytics
              </p>
              <p>Technologies Used: FastAPI, React, CrewAI, OpenCV, MongoDB</p>
              <div className="flex items-center mt-5 gap-1">
                <a
                  href="https://github.com/dipalee-fefar/ai-virtual-psychiatrist-main"
                  target="_blank"
                >
                  <Github
                    size={30}
                    className="bg-purple-200/80 dark:bg-yellow-200/15 rounded-lg p-1.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2}>
          <div className="w-full flex gap-5 flex-col md:flex-row-reverse bg-gray-500/5 p-5 rounded-xl border border-black/5 dark:border-white/5">
            <div className="w-full md:w-6/9">
              <h3 className="text-lg font-semibold text-purple-500 dark:text-blue-400">
                StudyNotion - Ed-Tech Platform
              </h3>
              <p className="my-3 text-justify tracking-[0.5px]">
              Built a full-featured online learning platform with interactive dashboards, course management, and secure JWT-based authentication. Designed and developed a fully responsive UI using TailwindCSS, ensuring a seamless experience across devices. Focused on scalability, clean architecture, and a smooth user journey.
              </p>
              <p>Technologies Used: React, MongoDB, Express.js, Node.js, TailwindCSS</p>
              <div className="flex items-center mt-5 gap-1">
                <a
                  href="https://github.com/dipalee-fefar/ed-tech-platform-main"
                  target="_blank"
                >
                  <Github
                    size={30}
                    className="bg-purple-200/80 dark:bg-yellow-200/15 rounded-lg p-1.5"
                  />
                </a>
              </div>
            </div>
            <div className="w-full max-w-90 h-50 md:h-auto bg-gray-800 relative rounded-lg overflow-hidden">
              <img src="/images/studynotion.png" />
            </div>
          </div>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.1}>
          <div className="w-full flex gap-5 flex-col md:flex-row-reverse bg-gray-500/5 p-5 rounded-xl border border-black/5 dark:border-white/5">
            <div className="w-full max-w-90 h-32 md:h-48 bg-gray-800 relative rounded-lg overflow-hidden">
              <img src="/images/familyapp.png" className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-6/9">
              <h3 className="text-lg font-semibold text-purple-500 dark:text-yellow-200">
                Detroja Connect - Community Platform
              </h3>
              <p className="my-3 text-justify tracking-[0.5px]">
                Created a real-time Gujarati community platform enabling event posting, announcements, and user engagement. Built with Firebase Firestore for real-time data synchronization and Cloud Messaging for notifications. Features include user authentication, event management, and community interactions.
              </p>
              <p>Technologies Used: Dart, Flutter, Firebase Console, GetX</p>
              <div className="flex items-center mt-5 gap-1">
                <a
                  href="https://github.com/dipalee-fefar/detrojasamaj"
                  target="_blank"
                >
                  <Github
                    size={30}
                    className="bg-purple-200/80 dark:bg-yellow-200/15 rounded-lg p-1.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}