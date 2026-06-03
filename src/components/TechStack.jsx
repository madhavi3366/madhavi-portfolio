function TechStack() {
  const tech = [
    "Python",
    "TensorFlow",
    "OpenCV",
    "FastAPI",
    "React",
    "Ollama",
    "Power BI",
    "MySQL",
    "Git",
    "GitHub",
  ];

  return (
    <section className="bg-slate-950 text-white py-20">
      <h2 className="text-5xl font-bold text-center mb-10 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
        Tech Stack
      </h2>

      <div className="flex flex-wrap justify-center gap-4 px-6">
        {tech.map((item) => (
          <div
            key={item}
            className="px-6 py-3 rounded-full bg-slate-800 border border-cyan-500 hover:bg-cyan-500 hover:text-black transition"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechStack;