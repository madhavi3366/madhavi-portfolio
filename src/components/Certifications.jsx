import python from "../assets/certificates/python.jpg";
import dataanalytics from "../assets/certificates/dataanalytics.jpg";
import ml from "../assets/certificates/ml.jpg";
import genai from "../assets/certificates/genai.jpg";
import deeplearning from "../assets/certificates/deeplearning.jpg";

function Certifications() {

  const certs = [
    {
      title: "Python Essentials",
      issuer: "Cisco Networking Academy",
      image: python,
    },
    {
      title: "Data Analytics Essentials",
      issuer: "Cisco Networking Academy",
      image: dataanalytics,
    },
    {
      title: "Machine Learning Foundations",
      issuer: "AWS Academy",
      image: ml,
    },
    {
      title: "Generative AI Foundations",
      issuer: "AWS Academy",
      image: genai,
    },
    {
      title: "Deep Learning",
      issuer: "Great Learning",
      image: deeplearning,
    },
  ];

  return (
    <section className="bg-slate-950 text-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-14">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certs.map((cert) => (
            <div
              key={cert.title}
              className="
              bg-slate-900
              rounded-2xl
              overflow-hidden
              border
              border-slate-700
              hover:border-cyan-500
              hover:scale-105
              transition
              duration-300
              "
            >

              <img
                src={cert.image}
                alt={cert.title}
                className="h-52 w-full object-cover"
              />

              <div className="p-5">

                <h3 className="text-xl font-bold text-cyan-400">
                  {cert.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  {cert.issuer}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Certifications;