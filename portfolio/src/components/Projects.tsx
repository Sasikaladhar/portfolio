export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Project One',
      description: 'A compelling creative project that showcases your vision and skills.',
      image: 'bg-blue-100',
      tags: ['Design', 'Creative'],
    },
    {
      id: 2,
      title: 'Project Two',
      description: 'Pushing boundaries with innovative approaches to visual storytelling.',
      image: 'bg-purple-100',
      tags: ['Photography', 'Art'],
    },
    {
      id: 3,
      title: 'Project Three',
      description: 'Collaborative work that demonstrates impact and creative excellence.',
      image: 'bg-green-100',
      tags: ['Collaboration', 'Creative'],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <div className={`${project.image} aspect-video flex items-center justify-center`}>
                <span className="text-gray-400">Project Image</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a href="#" className="text-gray-900 font-semibold hover:underline">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
