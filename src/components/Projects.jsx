import { useState } from "react";
import ProjectModal from "./ProjectModal";

/* Saarthi */
import saarthi1 from "../assets/projects/saarthi/saarthi1.jpg";
import saarthi2 from "../assets/projects/saarthi/saarthi2.jpg";

/* Multi-Agent */
import multi1 from "../assets/projects/multiagent/multi1.png";
import multi2 from "../assets/projects/multiagent/multi2.png";
import multi3 from "../assets/projects/multiagent/multi3.png";
import multi4 from "../assets/projects/multiagent/multi4.png";

/* SentiBeats */
import senti1 from "../assets/projects/sentibeats/senti1.jpg";
import senti2 from "../assets/projects/sentibeats/senti2.jpg";
import senti3 from "../assets/projects/sentibeats/senti3.jpg";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Saarthi: AI Interactive Robot",
      cover: saarthi1,
      images: [saarthi1, saarthi2],

      technologies:
        "Python, Raspberry Pi 4, Flask, OpenAI API, Speech Recognition",

      description:
        "Developed an AI-powered interactive robot capable of intelligent voice communication, real-time monitoring, motor control, and AI assistance using Raspberry Pi and OpenAI technologies.",
    },

    {
      title: "Multi-Agent AI Assistant",
      cover: multi1,
      images: [multi1, multi2, multi3, multi4],

      technologies:
        "FastAPI, React, Ollama, TinyLlama, LLaVA, Python",

      description:
        "Built a full-stack AI assistant supporting chat, PDF question answering, image understanding, local LLM integration, authentication, conversation history, and streaming responses.",
    },

    {
      title: "SentiBeats",
      cover: senti1,
      images: [senti1, senti2, senti3],

      technologies:
        "Python, OpenCV, TensorFlow, Flask, MediaPipe",

      description:
        "Created an emotion-aware music recommendation system that detects facial expressions and suggests personalized playlists with voice-controlled playback.",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-4">
          Featured Projects
        </h2>

        <p className="text-center text-gray-400 mb-14">
          AI • Machine Learning • Robotics • Full Stack
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="
              bg-slate-900
              rounded-2xl
              overflow-hidden
              border
              border-slate-800
              hover:border-cyan-500
              hover:-translate-y-2
              transition
              duration-300
              "
            >
              <img
                src={project.cover}
                alt={project.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold mb-3 text-cyan-400">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-400 mb-4">
                  {project.technologies}
                </p>

                <button
                  onClick={() =>
                    setSelectedProject(project)
                  }
                  className="
                  bg-cyan-500
                  hover:bg-cyan-600
                  px-5
                  py-2
                  rounded-lg
                  font-semibold
                  "
                >
                  View Details
                </button>

              </div>

            </div>
          ))}

        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;