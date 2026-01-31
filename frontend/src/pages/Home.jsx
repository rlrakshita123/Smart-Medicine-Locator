import { Link } from "react-router-dom";
import Chatbot from "../components/Chatbot";

function Home() {
  return (
    <div className="bg-teal-50 min-h-screen">

<section className="bg-teal-50 py-24">
  <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

    <div>
      <h1 className="text-4xl md:text-5xl font-semibold text-teal-900 tracking-tight">
        Smart Medicine Locator
      </h1>

      <p className="mt-5 text-lg text-gray-700 leading-relaxed max-w-xl">
        Find nearby medicines with real-time availability, intelligent
        recommendations, pharmacy rankings, and a reliable AI-powered
        medicine assistant — all in one place.
      </p>

      <div className="mt-8">
        <Link
          to="/search"
          className="inline-block bg-teal-600 text-white
                     px-8 py-3 rounded-lg text-base font-medium
                     hover:bg-teal-700 transition shadow-md"
        >
          Search Medicines
        </Link>
      </div>
    </div>

    <div className="flex justify-center">
      <img
         src="/hero1.png"
        //src="/hero.jpg"
        alt="Medicine Illustration"
        className="w-full max-w-md rounded-2xl shadow-lg"
      />
    </div>

  </div>
</section>



      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-teal-800 text-center mb-14">
          Platform Capabilities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full bg-teal-100 text-teal-700">
              CORE
            </span>
            <h3 className="text-xl font-semibold mb-3">
              Medicine Availability Search
            </h3>
            <p className="text-gray-600">
              Instantly find nearby pharmacies with real-time stock, pricing,
              and distance information.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full bg-gray-200 text-gray-700">
              INTELLIGENT
            </span>
            <h3 className="text-xl font-semibold mb-3">
              Smart Pharmacy Ranking
            </h3>
            <p className="text-gray-600">
              Pharmacies intelligently ranked using distance, price, and stock
              availability.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700">
              AI
            </span>
            <h3 className="text-xl font-semibold mb-3">
              Alternative Medicine Suggestions
            </h3>
            <p className="text-gray-600">
              Safe, AI-powered alternative medicine recommendations based on
              composition and usage.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
            <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
              SAFETY
            </span>
            <h3 className="text-xl font-semibold mb-3">
              Medicine Interaction Checker
            </h3>
            <p className="text-gray-600">
              Check whether two medicines are safe to take together based on known medical
              interaction data.
            </p>
          </div>
          <div className="bg-gradient-to-br from-teal-600 to-teal-500 text-white
                          rounded-2xl p-8 shadow-lg hover:shadow-2xl transition">
            <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full bg-white/20">
              AI ASSISTANT
            </span>
            <h3 className="text-xl font-semibold mb-3">
              Medicine Chatbot
            </h3>
            <p className="text-teal-100">
              Ask medicine-related questions and get instant, dataset-grounded
              answers via our AI assistant.
            </p>
          </div>

        </div>
      </section>

<section className="bg-white py-24">
  <div className="max-w-6xl mx-auto px-6">

    <h2 className="text-3xl font-bold text-teal-800 text-center mb-16">
      How It Works
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

      <div className="text-center">
        <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center
                        rounded-full bg-teal-100 text-teal-700 font-bold text-lg">
          1
        </div>
        <h3 className="text-lg font-semibold mb-2">
          Search a Medicine
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          Enter the medicine name you are looking for using our simple
          and fast search interface.
        </p>
      </div>

      <div className="text-center">
        <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center
                        rounded-full bg-teal-100 text-teal-700 font-bold text-lg">
          2
        </div>
        <h3 className="text-lg font-semibold mb-2">
          Find Nearby Pharmacies
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          We fetch real-time availability, pricing, and distance from
          nearby pharmacies.
        </p>
      </div>

      <div className="text-center">
        <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center
                        rounded-full bg-teal-100 text-teal-700 font-bold text-lg">
          3
        </div>
        <h3 className="text-lg font-semibold mb-2">
          AI Safety & Intelligence
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          Our system checks interactions, suggests safe alternatives,
          and evaluates medicine compatibility.
        </p>
      </div>

      <div className="text-center">
        <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center
                        rounded-full bg-teal-100 text-teal-700 font-bold text-lg">
          4
        </div>
        <h3 className="text-lg font-semibold mb-2">
          Get Ranked Results
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          Receive intelligently ranked results so you can make quick,
          confident, and informed decisions.
        </p>
      </div>

    </div>
  </div>
</section>

      <Chatbot />
    </div>
  );
}

export default Home;
