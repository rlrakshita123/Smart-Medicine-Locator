import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Feature3Alternatives() {
  const [medicine, setMedicine] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/recommend/alternatives",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ medicine_name: medicine }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || "Something went wrong");
      } else {
        setResult(data);
      }
    } catch {
      setError("Failed to connect to recommendation service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-teal-800 mb-2">
          Alternative Medicine Recommendation
        </h1>
        <p className="text-gray-600 mb-8">
          Find composition-based alternatives for a medicine.
          This feature focuses on medical equivalence, not brand names.
        </p>

        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Medicine Name or Salt
              </label>
              <input
                type="text"
                placeholder="e.g. Dolo 650, Paracetamol"
                value={medicine}
                onChange={(e) => setMedicine(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
                required
              />
            </div>

            <button
              type="submit"
              className="self-start bg-teal-600 text-white
                         px-6 py-2 rounded-lg font-semibold
                         hover:bg-teal-700 transition"
            >
              Find Alternatives
            </button>
          </form>
        </div>
        <div className="bg-teal-50 border border-teal-200
                        rounded-lg p-4 mb-6">
          <p className="text-sm text-teal-800">
            ⚠️ Alternatives are suggested based on medicine composition.
            Always consult a doctor before switching medicines.
          </p>
        </div>
        {loading && (
          <p className="text-gray-600 mb-4">
            Finding alternatives...
          </p>
        )}
        {error && (
          <p className="text-red-600 mb-4">
            {error}
          </p>
        )}
        {result && (
          <div>
            <h2 className="text-xl font-semibold mb-2">
              Suggested Alternatives
            </h2>

            <p className="text-sm text-gray-600 mb-4">
              Input detected as <strong>{result.input_type}</strong>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {result.alternatives.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5
                             border border-gray-200
                             shadow-sm"
                >
                  <h3 className="font-bold text-lg text-gray-800 mb-2">
                    {item.medicine_name}
                  </h3>

                  <p className="text-sm text-gray-700">
                    <strong>Composition:</strong> {item.composition}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Price:</strong> ₹{item.price}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Manufacturer:</strong> {item.manufacturer}
                  </p>
                </div>
              ))}
            </div>

         
            <div className="bg-white border rounded-xl p-6 text-center shadow">
              <p className="text-gray-700 mb-4">
                Want to check availability near you?
              </p>
              <button
                onClick={() => navigate("/search")}
                className="bg-teal-600 text-white
                           px-6 py-2 rounded-lg font-semibold
                           hover:bg-teal-700 transition"
              >
                Check Availability Nearby
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Feature3Alternatives;
