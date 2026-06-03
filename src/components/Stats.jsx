function Stats() {
  const stats = [
    { number: "8.72", label: "CGPA" },
    { number: "3+", label: "AI Projects" },
    { number: "5+", label: "Certifications" },
    { number: "2026", label: "Graduate" },
  ];

  return (
    <section className="bg-slate-900 text-white py-16">

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 px-6">

        {stats.map((item) => (
          <div
            key={item.label}
            className="
              bg-slate-800
              rounded-xl
              p-8
              text-center
              border
              border-slate-700
              hover:border-cyan-500
              hover:scale-105
              hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]
              transition
              duration-300
            "
          >
            <h3 className="text-4xl font-bold text-cyan-400">
              {item.number}
            </h3>

            <p className="mt-2 text-gray-400">
              {item.label}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Stats;