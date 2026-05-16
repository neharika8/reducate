"use client";

const programs = [
  {
    title: "Engineering",
    desc: "Build future-ready technical expertise"
  },
  {
    title: "AI & Data Science",
    desc: "Master next-generation intelligence"
  },
  {
    title: "Management",
    desc: "Lead global organizations"
  },
  {
    title: "Design",
    desc: "Shape creative digital experiences"
  },
  {
    title: "Commerce",
    desc: "Drive financial innovation"
  },
  {
    title: "Research",
    desc: "Push academic boundaries"
  }
];

export default function Programs() {
  return (
    <section id="programs" className="py-28 bg-slate-950 text-white">
      <h2 className="text-5xl font-bold text-center mb-16">
        Explore Programs
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
        {programs.map((program) => (
          <div
            key={program.title}
            className="group bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl hover:scale-105 hover:bg-blue-500/10 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold mb-4">
              {program.title}
            </h3>

            <p className="text-slate-300">
              {program.desc}
            </p>

            <button className="mt-6 text-blue-400 group-hover:text-white transition">
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}