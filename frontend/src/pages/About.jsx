function About() {
  return (
    <div className="bg-gray-50">

      <section className="max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold text-teal-900">
          About Smart Medicine Locator
        </h1>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          Smart Medicine Locator helps people make safer, faster healthcare
          decisions by combining real-time medicine availability, interaction
          safety checks, and intelligent recommendations — all in one platform.
        </p>
      </section>


      <section className="max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-2 gap-16">

        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 mt-12">
            Why This Platform Exists
          </h2>
          <p className="text-gray-600 leading-relaxed">
            In urgent situations, finding the right medicine shouldn’t require
            visiting multiple pharmacies or guessing about safety.
            Smart Medicine Locator brings clarity by showing availability,
            pricing, and interaction risks upfront.
          </p>
        </div>

        <img
          src="/about1.jpg"
          alt="Healthcare"
          className="w-full max-h-[260px] object-cover rounded-xl shadow-sm"
        />

        <img
          src="/about2.png"
          alt="Medicine intelligence"
          className="w-full max-h-[260px] object-cover rounded-xl shadow-sm"
        />

        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 mt-12">
            Intelligence, Not Guesswork
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The platform doesn’t just display data — it understands it.
            Pharmacy ranking, alternative suggestions, and interaction checks
            are driven by structured datasets and carefully designed logic.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 mt-12">
            Dataset-Aware Medicine Assistant
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Unlike generic chatbots, our assistant is grounded in curated
            medicine datasets. It answers questions about usage, safety,
            interactions, and alternatives with accuracy and transparency.
          </p>
        </div>

        <img
          src="/about3.jpg"
          alt="AI healthcare"
          className="w-full max-h-[260px] object-cover rounded-xl shadow-sm"
        />

      </section>

       <section className="bg-teal-100/70 border-t border-teal-200">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h3 className="text-2xl font-semibold text-teal-900 mb-4">
            Healthcare Decisions, Simplified
          </h3>

          <p className="text-gray-700 leading-relaxed">
            Whether you’re checking medicine availability, verifying
            interactions, or exploring safe alternatives — Smart Medicine
            Locator supports confident, informed decisions when health matters
            most.
          </p>
        </div>
      </section>

    </div>
  );
}

export default About;
