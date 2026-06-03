import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-900 text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-14">
          Let's Connect
        </h2>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="space-y-6">

            <div className="bg-slate-800 p-6 rounded-xl hover:border hover:border-cyan-500 transition">
              <FaEnvelope className="text-cyan-400 text-2xl mb-3" />

              <a
                href="mailto:odurimadhavi3366@gmail.com"
                className="text-lg hover:text-cyan-400"
              >
                odurimadhavi3366@gmail.com
              </a>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl hover:border hover:border-cyan-500 transition">
              <FaLinkedin className="text-cyan-400 text-2xl mb-3" />

              <a
                href="https://www.linkedin.com/in/oduri-madhavi-761666287"
                target="_blank"
                rel="noreferrer"
                className="text-lg hover:text-cyan-400"
              >
                LinkedIn Profile
              </a>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl hover:border hover:border-cyan-500 transition">
              <FaGithub className="text-cyan-400 text-2xl mb-3" />

              <a
                href="https://github.com/madhavi3366"
                target="_blank"
                rel="noreferrer"
                className="text-lg hover:text-cyan-400"
              >
                GitHub Profile
              </a>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl hover:border hover:border-cyan-500 transition">
              <FaMapMarkerAlt className="text-cyan-400 text-2xl mb-3" />

              <p className="text-lg">
                Hyderabad, India
              </p>
            </div>

          </div>

          {/* Right Side */}
          <div
            className="
            bg-gradient-to-br
            from-cyan-500
            via-blue-600
            to-purple-600
            rounded-3xl
            p-10
            shadow-[0_0_50px_rgba(6,182,212,0.5)]
            "
          >
            <h3 className="text-4xl font-bold mb-6">
              Open for AI & Data Analytics Opportunities
            </h3>

            <p className="text-lg leading-8 mb-10">
              I am actively seeking opportunities in Artificial
              Intelligence, Machine Learning, Data Analytics,
              Generative AI, and Full-Stack Development.

              <br />
              <br />

              Passionate about building intelligent systems,
              solving real-world problems, and collaborating
              with innovative teams to create impactful AI
              solutions.
            </p>

            <div className="grid gap-4">

              <a
                href="mailto:odurimadhavi3366@gmail.com"
                className="
                bg-white/10
                backdrop-blur-md
                p-4
                rounded-xl
                flex
                items-center
                gap-3
                hover:bg-white/20
                transition
                "
              >
                <FaEnvelope />
                Email Me
              </a>

              <a
                href="https://www.linkedin.com/in/oduri-madhavi-761666287"
                target="_blank"
                rel="noreferrer"
                className="
                bg-white/10
                backdrop-blur-md
                p-4
                rounded-xl
                flex
                items-center
                gap-3
                hover:bg-white/20
                transition
                "
              >
                <FaLinkedin />
                Connect on LinkedIn
              </a>

              <a
                href="https://github.com/madhavi3366"
                target="_blank"
                rel="noreferrer"
                className="
                bg-white/10
                backdrop-blur-md
                p-4
                rounded-xl
                flex
                items-center
                gap-3
                hover:bg-white/20
                transition
                "
              >
                <FaGithub />
                View GitHub Projects
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;