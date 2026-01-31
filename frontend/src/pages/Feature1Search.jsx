import { useState } from "react";


function Feature1Search() {
  const [area, setArea] = useState("");
  const [pincode, setPincode] = useState("");
  const [medicine, setMedicine] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [sortMode, setSortMode] = useState("distance");

  const isFormValid =
    area.trim() !== "" &&
    medicine.trim() !== "" &&
    /^[0-9]{6}$/.test(pincode);


  const fetchResults = async (mode = sortMode) => {
  setLoading(true);
  setError("");
  setResults([]);

  try {
    const response = await fetch(
      `http://localhost:5000/api/medicine/nearby?sort=${mode}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ area, pincode, medicine }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || "Something went wrong");
    } else {
      setResults(data.results || []);
    }
  } catch {
    setError("Failed to connect to server");
  } finally {
    setLoading(false);
  }
};


  const handleSubmit = (e) => {
  e.preventDefault();
  fetchResults();
};


  const handleClearSearch = () => {
    setArea("");
    setPincode("");
    setMedicine("");
    setResults([]);
    setError("");
};

const handleSortChange = (mode) => {
  setSortMode(mode);
  if (results.length > 0) {
    fetchResults(mode);
  }
};



  return (
    <div className="bg-gray-50 min-h-screen px-6 py-10">
      <div className="max-w-6xl mx-auto">

        
        <h1 className="text-3xl font-bold text-teal-800 mb-6">
          Medicine Availability Search
        </h1>

        
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => handleSortChange("distance")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border
              ${sortMode === "distance"
                ? "bg-teal-600 text-white border-teal-600"
                : "bg-white text-gray-700 border-gray-300"}`}
          >
            Distance
          </button>

          <button
            onClick={() => handleSortChange("smart")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border
              ${sortMode === "smart"
                ? "bg-teal-600 text-white border-teal-600"
                : "bg-white text-gray-700 border-gray-300"}`}
          >
            Smart Ranking
          </button>
        </div>


        
        <div className="bg-white rounded-xl shadow p-6 mb-10">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div>
              <label className="block text-sm font-medium mb-1">Area</label>
              <input
                type="text"
                placeholder="e.g. BTM Layout"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Pincode</label>
              <input
                type="text"
                placeholder="e.g. 560076 (6-digit pincode)"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Medicine Name
              </label>
              <input
                type="text"
                placeholder="e.g. Paracetamol, Dolo"
                value={medicine}
                onChange={(e) => setMedicine(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                disabled={!isFormValid}
                className="bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
              >
                Search Nearby Pharmacies
              </button>
            </div>
          </form>
        </div>

       
        {loading && (
          <p className="text-gray-600 mb-6">Searching pharmacies...</p>
        )}

        {error && (
          <p className="text-red-600 mb-6">{error}</p>
        )}

       

       
        {results.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Nearby Pharmacies
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5
                            border border-gray-200
                            shadow-sm hover:shadow-lg
                            transition-shadow duration-300"
                >
                  <div className="border-l-4 border-teal-500 pl-4">
                    {sortMode === "smart" && item.rank === 1 && (
                      <span className="inline-block mb-2 px-3 py-1
                                      text-xs font-semibold
                                      bg-teal-100 text-teal-800
                                      rounded-full">
                        Best Choice
                      </span>
                    )}

                    <h3 className="font-bold text-lg text-gray-800 mb-3">
                        {item.pharmacyName}
                    </h3>

                    <p className="text-sm text-gray-700">
                        <strong>Area:</strong> {item.area}
                    </p>
                    <p className="text-sm text-gray-700">
                        <strong>Distance:</strong> {item.distance.toFixed(2)} km
                    </p>
                    <p className="text-sm text-gray-700">
                        <strong>Medicine:</strong> {item.medicine.name}
                    </p>
                    <p className="text-sm text-gray-700">
                        <strong>Price:</strong> ₹{item.medicine.price}
                    </p>
                    <p className="text-sm text-gray-700">
                        <strong>Stock:</strong> {item.medicine.quantity}
                    </p>
                    </div>

                </div>
              ))}
            </div>
          </div>
        )}

        
        {results.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl p-5  mt-6
                        shadow-sm flex flex-col md:flex-row
                        justify-between gap-4">

            
            <div>
            <h3 className="font-semibold text-gray-800 mb-2">
                Search Summary
            </h3>

            <p className="text-sm text-gray-700">
                <strong>Area:</strong> {area}
            </p>
            <p className="text-sm text-gray-700">
                <strong>Pincode:</strong> {pincode}
            </p>
            <p className="text-sm text-gray-700 mb-3">
                <strong>Medicine:</strong> {medicine}
            </p>

           
            <div className="flex gap-3">
                <button
                onClick={handleClearSearch}
                className="text-sm px-4 py-2 rounded-md
                            border border-gray-300 text-gray-700
                            hover:bg-gray-100 transition"
                >
                Clear Search
                </button>

                <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-sm px-4 py-2 rounded-md
                            bg-teal-600 text-white
                            hover:bg-teal-700 transition"
                >
                Modify Search
                </button>
            </div>
            </div>
            <div className="bg-teal-50 border border-teal-200
                            rounded-lg p-4 max-w-sm">
            <h4 className="text-sm font-semibold text-teal-800 mb-1">
                Ranking Info
            </h4>
            <p className="text-sm text-teal-700">
            {sortMode === "distance" ? (
              <>
                Results are sorted by <strong>distance</strong>.
              </>
            ) : (
              <>
                Results are ranked using <strong>distance, price, and stock</strong>&nbsp;
                for smarter recommendations.
              </>
            )}
          </p>

            </div>

        </div>
        )}

      </div>
    </div>
  );
}

export default Feature1Search;
