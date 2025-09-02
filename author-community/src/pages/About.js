import about from "../data/about.json";

export default function About() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] rounded-xl shadow-lg text-gray-900">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <img
          src={about.photo}
          alt={about.name}
          className="w-60 h-60 object-cover rounded-full shadow-2xl"
        />
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#F472B6]">
            About {about.name}
          </h1>
          <p className="mb-6 text-gray-700">{about.bio}</p>

          <h2 className="text-2xl md:text-3xl font-bold mt-6 mb-2 text-[#F472B6]">
            Writing Philosophy
          </h2>
          <p className="text-gray-700">{about.writingPhilosophy}</p>

          <h2 className="text-2xl md:text-3xl font-bold mt-6 mb-2 text-[#F472B6]">
            Inspirations
          </h2>
          <p className="text-gray-700">{about.inspirations}</p>

          <h2 className="text-2xl md:text-3xl font-bold mt-6 mb-2 text-[#F472B6]">
            Achievements
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            {about.achievements.map((ach, i) => (
              <li key={i}>{ach}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
