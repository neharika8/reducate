"use client";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        <div>
          <h2 className="text-3xl font-bold text-blue-400">
            JGUNI
          </h2>
          <p className="mt-4 text-slate-400">
            Empowering tomorrow’s leaders through innovation,
            academic excellence, and transformative learning.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-lg">
            Programs
          </h3>
          <ul className="space-y-2 text-slate-400">
            <li>Engineering</li>
            <li>Management</li>
            <li>AI & ML</li>
            <li>Commerce</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-lg">
            Quick Links
          </h3>
          <ul className="space-y-2 text-slate-400">
            <li>Admissions</li>
            <li>Campus Life</li>
            <li>Research</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-lg">
            Connect With Us
          </h3>

          <div className="space-y-2 text-slate-400">
            <p className="hover:text-white cursor-pointer">Instagram</p>
            <p className="hover:text-white cursor-pointer">YouTube</p>
            <p className="hover:text-white cursor-pointer">LinkedIn</p>
          </div>
        </div>
      </div>

      <div className="text-center mt-12 text-slate-500 border-t border-slate-800 pt-6">
        © 2026 JG University. All Rights Reserved.
      </div>
    </footer>
  );
}