function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">

      <div className="bg-slate-900 max-w-5xl w-full rounded-2xl p-6 overflow-y-auto max-h-[90vh] border border-cyan-500">

        <button
          onClick={onClose}
          className="float-right text-white text-2xl"
        >
          ✕
        </button>

        <h2 className="text-4xl font-bold text-cyan-400 mb-6">
          {project.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {project.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={project.title}
              className="rounded-xl w-full"
            />
          ))}
        </div>

        <h3 className="text-2xl font-semibold mb-3">
          Technologies Used
        </h3>

        <p className="text-gray-300 mb-6">
          {project.technologies}
        </p>

        <h3 className="text-2xl font-semibold mb-3">
          Description
        </h3>

        <p className="text-gray-300 leading-8">
          {project.description}
        </p>

      </div>

    </div>
  );
}

export default ProjectModal;