import { useEffect, useState } from "react";
import { Link } from "react-scroll";

const Home = () => {
  const phrases = [
    "Full stack developer...!",
    "Flutter mobile Application developer...!",
    "Data Analytics...!"
  ];
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      setText((prev) =>
        isDeleting
          ? fullText.substring(0, prev.length - 1)
          : fullText.substring(0, prev.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting]);

  return (
    <div
      id="home"
      className="min-h-[90vh] flex flex-col md:flex-row items-center justify-center md:justify-evenly px-4 md:px-16 bg-white dark:bg-gray-900"
    >
      {/* Left Side */}
      <div className="w-full md:w-3/6 lg:w-2/5 p-6 flex flex-col gap-8 text-gray-800 dark:text-white">
        {/* Intro Section */}
        <div className="text-center md:text-left text-5xl md:text-6xl font-extrabold leading-tight flex flex-col gap-2">
          <span className="text-blue-400 transition-transform hover:-translate-y-1 hover:scale-105">
            Hi! I am
          </span>
          <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent transition-transform hover:-translate-y-1 hover:scale-105">
            Dipalee...
          </span>
        </div>

        {/* Animated Text */}
        <p className="text-xl md:text-xl lg:text-2xl text-left text-gray-600 dark:text-gray-300 h-10">
          I’m a <span className="font-semibold text-blue-500">{text}</span>
          <span className="animate-blink ml-1">|</span>
        </p>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-start gap-6">
          <a
            href="https://www.linkedin.com/in/dipalee-fefar-8470132b9/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform bg-blue-400/10 p-2 rounded"
          >
            <img
              src="/images/linkedin.png"
              alt="LinkedIn"
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&to=dipaleefefar@gmail.com&su=Contact&body=Hi%20Dipalee%20..."
            target="_blank"
            className="hover:scale-110 transition-transform bg-blue-400/10 p-2 rounded"
          >
            <img src="/images/gmail.png" alt="Gmail" className="w-8 h-8" />
          </a>
          <a
            href="https://github.com/dipalee-fefar"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform bg-blue-400/10 p-2 rounded"
          >
            <img src="/images/github.png" alt="GitHub" className="w-8 h-8" />
          </a>
        </div>

        {/* View Projects Button */}
        <a
          smooth={true}
          duration={1000}
          offset={-70} // adjust based on navbar height
          spy={true}
          activeClass="text-blue-600 dark:text-blue-400"
          href="/DipaleeFefar_Resume.pdf"
          target="_blank"
          className="mx-auto md:mx-0 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 px-6 py-2 rounded-lg font-medium text-lg transition-transform hover:scale-95"
        >
          View Resume
        </a>
      </div>

      {/* Right Side */}
      <div className="w-full shadow-md hover:shadow-lg rounded-full md:w-1/3 flex justify-center">
        <img
          src="/images/women_icon.png"
          alt="Developer"
          className="rounded-full w-3/4 md:w-full max-w-md hover:scale-105 transition-transform"
        />
      </div>
    </div>
  );
};

export default Home;
