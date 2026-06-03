import aiimage from "../assets/ai-image.jpg";
import { FaBrain, FaRobot, FaChartLine, FaCode } from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          About Me
        </h2>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <div className="relative flex justify-center">

            <div className="absolute w-72 h-72 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            <img
              src={aiimage}
              alt="Madhavi"
              className="
              w-80
              h-80
              object-cover
              rounded-3xl
              border
              border-cyan-500
              shadow-[0_0_50px_rgba(6,182,212,0.4)]
              "
            />
          </div>

          {/* Right */}
          <div>

            <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
  Building Intelligent Systems with AI
</h3>

            <p className="text-gray-300 leading-8 mb-8">
              I am a B.Tech Artificial Intelligence student at
              Vidya Jyothi Institute of Technology with a strong
              passion for AI Engineering, Data Analytics,
              Machine Learning and Generative AI.

              I enjoy building intelligent applications that
              combine AI models, automation, analytics and
              full-stack development to solve real-world problems.
            </p>

            <div className="grid md:grid-cols-2 gap-4">

              <div className="bg-slate-800 p-5 rounded-xl border border-cyan-500">
                <FaBrain className="text-cyan-400 text-3xl mb-3" />
                <h4 className="font-bold">Machine Learning</h4>
              </div>

              <div className="bg-slate-800 p-5 rounded-xl border border-cyan-500">
                <FaRobot className="text-cyan-400 text-3xl mb-3" />
                <h4 className="font-bold">Generative AI</h4>
              </div>

              <div className="bg-slate-800 p-5 rounded-xl border border-cyan-500">
                <FaChartLine className="text-cyan-400 text-3xl mb-3" />
                <h4 className="font-bold">Data Analytics</h4>
              </div>

              <div className="bg-slate-800 p-5 rounded-xl border border-cyan-500">
                <FaCode className="text-cyan-400 text-3xl mb-3" />
                <h4 className="font-bold">Full Stack AI</h4>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;