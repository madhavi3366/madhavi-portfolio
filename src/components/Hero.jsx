import profile from "../assets/profile.jpeg";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaFileDownload } from "react-icons/fa";

function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white flex items-center">

      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <p className="text-cyan-400 text-lg mb-4 font-medium">
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text">
              Oduri Madhavi
            </h1>

            <TypeAnimation
              sequence={[
                "AI Engineer",
                2000,
                "Machine Learning Enthusiast",
                2000,
                "Data Analytics Learner",
                2000,
                "Full Stack AI Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-2xl md:text-3xl text-cyan-400 font-semibold block mb-6"
            />

            <p className="text-gray-300 text-lg leading-8 max-w-2xl">
              Aspiring AI Engineer with expertise in Machine Learning,
              Deep Learning, Computer Vision, NLP, Generative AI and
              Data Analytics. Passionate about building intelligent
              systems that solve real-world problems through innovative
              AI-driven solutions.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="https://github.com/madhavi3366"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 hover:scale-105 transition-all duration-300 px-6 py-3 rounded-lg font-semibold text-black"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/oduri-madhavi-761666287"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-cyan-500 hover:bg-cyan-500 hover:text-black hover:scale-105 transition-all duration-300 px-6 py-3 rounded-lg font-semibold"
              >
                <FaLinkedin />
                LinkedIn
              </a>

              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 hover:scale-105 transition-all duration-300 px-6 py-3 rounded-lg font-semibold"
              >
                <FaFileDownload />
                Resume
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="flex justify-center">

            <div className="relative">

              <div
                className="
                  absolute
                  inset-0
                  bg-cyan-500
                  rounded-full
                  blur-3xl
                  opacity-30
                  scale-110
                "
              ></div>

              <img
                src={profile}
                alt="Oduri Madhavi"
                className="
                  relative
                  w-72
                  h-72
                  md:w-96
                  md:h-96
                  object-cover
                  rounded-full
                  border-4
                  border-cyan-500
                  shadow-[0_0_60px_rgba(6,182,212,0.6)]
                  float-animation
                "
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;