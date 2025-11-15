import { Circle } from "lucide-react";
import FadeInOnScroll from "./FadeInOnScroll";
import { ExternalLink } from "lucide-react";

export default function About() {
  return (
    <div
      id="about"
      className="scroll-mt-[10vh] m-0 md:m-8 lg:m-16 p-4 min-h-screen"
    >
      <div className="flex items-center gap-3 mb-5">
        <h2 className="min-w-30 text-blue-500 dark:text-blue-400 text-2xl font-bold ">
          About Me
        </h2>
        <span className="flex items-center w-full text-blue-500 dark:text-blue-400">
          <Circle size={12} className=" fill-blue-500 fill:text-blue-400" />
          <hr className="w-full " />
        </span>
      </div>

      <FadeInOnScroll>
        <div className="flex flex-col md:flex-row items-center bg-gray-500/10 rounded-xl p-5 gap-5 mb-10">
          <img src="/images/women_icon.png" className="h-40" />
          <p className="text-lg tracking-[0.8px] text-center md:text-justify">
            Hii!, I am Dipalee Fefar. Built a range of intelligent and scalable applications including an AI-powered Virtual Psychiatrist using FastAPI, CrewAI, and OpenCV for real-time emotion detection, multi-agent workflows, and persistent user memory with a React-based interface. Developed StudyNotion, a fully functional Learning Management System with secure JWT authentication, dashboards, and responsive Tailwind CSS UI. Created Detroja Connect, a real-time Gujarati community platform enabling event posting, announcements, and user engagement powered by Firebase Firestore and Cloud Messaging. Each project emphasizes clean architecture, modern UI/UX, and seamless integration between frontend and backend systems.
          </p>
        </div>
      </FadeInOnScroll>
      <h2 className="text-blue-500 dark:text-blue-400 text-xl font-bold my-5">
        Skills
      </h2>
      <div>
        <h3 className="text-gray-600 dark:text-gray-300 text-lg font-semibold my-5">
          Competitive Programming
        </h3>
        <FadeInOnScroll delay={0.3}>
          {" "}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="bg-gray-500/15 flex items-center gap-3 w-full md:w-1/2 rounded-md p-2">
              <img
                src="/images/leetcode.png"
                className="h-20 aspect-square bg-white/5 p-2 rounded"
              />
              <div>
                <div className="flex gap-2 items-center">
                  <h3 className="text-yellow-400/80 font-semibold">Leetcode</h3>
                  <a
                    href="https://leetcode.com/u/dipalee_fefar/"
                    target="_blank"
                  >
                    <ExternalLink size={18} className="text-blue-400" />
                  </a>
                </div>
                <p className="mb-1">
                  Active participant in competitive coding challenges with a
                  focus on data structures and algorithms.
                </p>
              </div>
            </div>
          </div>
        </FadeInOnScroll>
      </div>

      <div>
        <h3 className="text-gray-600 dark:text-gray-300 text-lg font-semibold my-5">
          Programming languages
        </h3>
        <FadeInOnScroll delay={0.3}>
          {" "}
          <div className="flex flex-wrap gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/c.png" className="w-16 h-16" />
              </div>
              <p>C</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/java.png" className="w-16 h-16" />
              </div>
              <p>Java</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/python.png" className="w-16 h-16" />
              </div>
              <p>Python</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/js.png" className="w-16 h-16" />
              </div>
              <p>Javascript</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/sql.png" className="w-16 h-16" />
              </div>
              <p>SQL</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/dartlogo.png" className="w-16 h-16" />
              </div>
              <p>Dart</p>
            </div>
          </div>
        </FadeInOnScroll>

        <h3 className="text-gray-600 dark:text-gray-300 text-lg font-semibold my-5">
          Frameworks / Libraries
        </h3>
        <FadeInOnScroll delay={0.5}>
          <div className="flex flex-wrap gap-10">
            <div className="flex flex-col items-center">
              <img
                src="/images/mongo.png"
                className="w-20 h-20 rounded-full border-2 p-0.5 border-blue-400/20"
              />
              <p>Mongodb</p>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="/images/express.png"
                className="bg-gray-50 w-20 h-20 rounded-full border-2 p-0.5 border-blue-400/20"
              />
              <p>Express</p>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="/images/react.png"
                className="w-20 h-20 rounded-full border-2 p-0.5 border-blue-400/20"
              />
              <p>React</p>
            </div>

            <div className="flex flex-col items-center">
              <img
                src="/images/node.png"
                className="w-20 h-20 rounded-full border-2 p-0.5 border-blue-400/20"
              />
              <p>Node</p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src="/images/tailwind.png"
                className="w-20 h-20 rounded-full border-2 p-0.5 border-blue-400/20"
              />
              <p>Tailwind</p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src="/images/flutterlogo.png"
                className="w-20 h-20 rounded-full border-2 p-0.5 border-blue-400/20"
              />
              <p>Flutter</p>
            </div>
          </div>
        </FadeInOnScroll>

        <h3 className="text-gray-600 dark:text-gray-300 text-lg font-semibold my-5">
          Python Libraries
        </h3>
        <FadeInOnScroll delay={0.8}>
          {" "}
          <div className="flex flex-wrap gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/numpy.png" className="w-16 h-16" />
              </div>
              <p>NumPy</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/pandas.png" className="w-16 h-16" />
              </div>
              <p>Pandas</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/sklearn.png" className="w-16 h-16" />
              </div>
              <p>sk-learn</p>
            </div>
            {/* <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/seaborn.png" className="w-16 h-16" />
              </div>
              <p>Seaborn</p>
            </div> */}
            {/* <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/matplotlib.png" className="w-16 h-16" />
              </div>
              <p>Matplotlib</p>
            </div> */}
            <div className="flex flex-col items-center">
              <div className="bg-gray-500/15 rounded-full p-3">
                <img src="/images/nltk.png" className="w-16 h-16" />
              </div>
              <p>NLTK</p>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </div>
  );
}
