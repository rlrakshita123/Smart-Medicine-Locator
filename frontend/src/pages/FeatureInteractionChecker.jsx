import { useState } from "react";

const FeatureInteractionChecker = () => {
  const [medicine1, setMedicine1] = useState("");
  const [medicine2, setMedicine2] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckInteraction = async () => {
    if (!medicine1 || !medicine2) {
      setError("Please enter both medicine names.");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/interactions/check",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ medicine1, medicine2 })
        }
      );

      const data = await response.json();
      setResult(data.data);
    } catch (err) {
      setError("Unable to check interaction. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskStyles = (riskLevel) => {
    if (riskLevel === "safe")
      return "bg-green-50 border-green-300 text-green-800";
    if (riskLevel === "caution")
      return "bg-yellow-50 border-yellow-300 text-yellow-800";
    if (riskLevel === "not_recommended")
      return "bg-red-50 border-red-300 text-red-800";
    return "";
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
     
      <h1 className="text-3xl font-bold text-teal-700 mb-2 text-center">
        Medicine Interaction Checker
      </h1>
      <p className="text-gray-600 mb-8 max-w-3xl mx-auto text-center">
        Check whether two medicines are safe to take together based on known
        medical interaction data.
      </p>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-3xl mx-auto">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Medicine
            </label>
            <input
              type="text"
              placeholder="e.g. Dolo 650"
              value={medicine1}
              onChange={(e) => setMedicine1(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2
                         focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Second Medicine
            </label>
            <input
              type="text"
              placeholder="e.g. Ibuprofen"
              value={medicine2}
              onChange={(e) => setMedicine2(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2
                         focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <button
            onClick={handleCheckInteraction}
            disabled={loading}
            className="mt-2 bg-teal-600 text-white px-6 py-2 rounded-md
                       hover:bg-teal-700 transition disabled:opacity-50"
          >
            {loading ? "Checking..." : "Check Interaction"}
          </button>

          {error && (
            <p className="text-red-600 text-sm mt-2">{error}</p>
          )}
        </div>
      </div>

      {result && (
        <div className="mt-10 max-w-3xl mx-auto">
          <div
            className={`rounded-xl border shadow-sm p-6 ${
              result.riskLevel === "safe"
                ? "bg-green-50 border-green-300"
                : result.riskLevel === "caution"
                ? "bg-yellow-50 border-yellow-300"
                : "bg-red-50 border-red-300"
            }`}
          >
            <h2
              className={`text-xl font-semibold mb-3 text-center ${
                result.riskLevel === "safe"
                  ? "text-green-700"
                  : result.riskLevel === "caution"
                  ? "text-yellow-700"
                  : "text-red-700"
              }`}
            >
              Risk Level: {result.riskLevel.replace("_", " ")}
            </h2>

            <p className="text-gray-700 text-center mb-3">
              {result.explanation}
            </p>

            {result.advice && (
              <p className="text-sm text-gray-600 italic text-center">
                {result.advice}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mt-10 max-w-3xl mx-auto bg-teal-50 border border-teal-200
                rounded-lg px-4 py-3 text-sm text-teal-800 text-center">
        ⚠️ Interaction results are based on known medical data. Always consult a
        healthcare professional before combining medicines.
      </div>
    </div>
  );
};

export default FeatureInteractionChecker;
