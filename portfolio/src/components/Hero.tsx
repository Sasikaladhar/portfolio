export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
      <div className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
          Creative Work, Beautifully Presented
        </h1>
        <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed">
          Welcome to my portfolio. I create exceptional work that tells stories and inspires.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="inline-block px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition"
          >
            View My Work
          </a>
          <a
            href="#about"
            className="inline-block px-8 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
