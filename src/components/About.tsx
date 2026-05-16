export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585"
          alt="Campus"
          className="rounded-3xl shadow-xl"
        />

        <div>
          <h2 className="text-4xl font-bold">About JG University</h2>
          <p className="mt-6 text-gray-600 text-lg">
            We nurture future leaders through innovation,
            academic excellence, and transformative experiences.
          </p>
        </div>
      </div>
    </section>
  );
}