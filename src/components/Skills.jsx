function Skills() {
  const skills = [
    "Python",
    "SQL",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Generative AI",
    "Computer Vision",
    "TensorFlow",
    "OpenCV",
    "React",
    "FastAPI",
    "Power BI",
    "Git",
    "GitHub",
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 text-white py-20"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Technical Skills
      </h2>

      <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-4 px-6">
        {skills.map((skill) => (
  <div
    key={skill}
    className="
      bg-cyan-500/10
      border
      border-cyan-500
      px-5
      py-3
      rounded-full
      hover:bg-cyan-500
      hover:text-black
      hover:scale-110
      transition
      duration-300
    "
  >
    {skill}
  </div>
))}
      </div>
    </section>
  );
}

export default Skills;