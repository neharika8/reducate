export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6">
      <h2 className="text-4xl font-bold text-center mb-16">
        Student Voices
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[1,2,3].map((item) => (
          <div key={item} className="p-8 border rounded-2xl">
            <p>"An incredible learning experience."</p>
            <h4 className="mt-4 font-semibold">Student {item}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}