export default function Skills() {
  const skills = [
    { category: 'Visual Arts', items: ['Photography', 'Digital Design', 'Illustration'] },
    { category: 'Creative Tools', items: ['Adobe Creative Suite', 'Figma', 'Procreate'] },
    { category: 'Storytelling', items: ['Narrative Design', 'Content Creation', 'Branding'] },
    { category: 'Soft Skills', items: ['Art Direction', 'Collaboration', 'Communication'] },
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Skills & Expertise</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{skillGroup.category}</h3>
              <ul className="space-y-2">
                {skillGroup.items.map((skill) => (
                  <li key={skill} className="flex items-center text-gray-600">
                    <span className="inline-block w-2 h-2 bg-gray-900 rounded-full mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
