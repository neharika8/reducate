"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-600">
          JGUNI
        </h1>

        <div className="hidden md:flex gap-8 font-medium">
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#testimonials">Success Stories</a>
          <a href="#">Admissions</a>
        </div>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
          Apply Now
        </button>
      </div>
    </nav>
  );
}