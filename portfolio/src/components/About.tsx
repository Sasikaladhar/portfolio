export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I'm a creative professional passionate about bringing ideas to life. With years of experience
              in visual storytelling, I craft compelling narratives through design, photography, or whatever
              medium best serves the story.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              My work focuses on creating meaningful connections between ideas and audiences. Every project
              is an opportunity to explore new creative possibilities.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              When I'm not creating, you can find me exploring new techniques, seeking inspiration in nature,
              or collaborating with other creatives.
            </p>
          </div>
          <div className="bg-gray-200 rounded-lg aspect-square flex items-center justify-center">
            <span className="text-gray-500">Your portrait here</span>
          </div>
        </div>
      </div>
    </section>
  );
}
