const Pharmacy = require("../models/Pharmacy");
const { getCoordinates } = require("../services/geocodingService");
const { calculateDistance } = require("../services/distanceService");
const {
  rankByDistance,
  rankBySmartScore
} = require("../services/rankingService");

async function findNearbyPharmacies(req, res) {
  try {
    const { area, pincode, medicine } = req.body;

    if (!area || !pincode || !medicine) {
      return res.status(400).json({
        message: "area, pincode and medicine are required",
      });
    }

    const normalizedInput = medicine.trim().toLowerCase();

    const { latitude, longitude } = await getCoordinates(area, pincode);

    const pharmacies = await Pharmacy.find({});

    if (!pharmacies.length) {
      return res.status(404).json({
        message: "No pharmacies found in database",
      });
    }

    const matchingPharmacies = [];

    pharmacies.forEach((pharmacy) => {
      const foundMedicine = pharmacy.medicines.find(
        (med) =>
          med.name.toLowerCase().includes(normalizedInput) &&
          med.quantity > 0
      );

      if (foundMedicine) {
        const distance = calculateDistance(
          latitude,
          longitude,
          pharmacy.location.latitude,
          pharmacy.location.longitude
        );

        matchingPharmacies.push({
          pharmacyName: pharmacy.name,
          area: pharmacy.area || "Bangalore",
          distance,
          medicine: {
            name: foundMedicine.name,
            price: foundMedicine.price,
            quantity: foundMedicine.quantity,
          },
        });
      }
    });
    if (!matchingPharmacies.length) {
      return res.status(404).json({
        message: "Medicine not found in nearby pharmacies",
      });
    }

    const sortMode = req.query.sort || "distance";

    let rankedResults;

    if (sortMode === "smart") {
      rankedResults = rankBySmartScore(matchingPharmacies);
    } else {
      rankedResults = rankByDistance(matchingPharmacies);
    }

    return res.status(200).json({
      searchedMedicine: medicine,
      sortMode,
      results: rankedResults.slice(0, 6),
    });

  } catch (error) {
    console.error("Error in findNearbyPharmacies:", error.message);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

async function getMedicineSuggestions(req, res) {
  try {
    const { q } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(200).json({
        query: q || "",
        suggestions: [],
      });
    }

    const normalizedQuery = q.trim().toLowerCase();

    const pharmacies = await Pharmacy.find({}, { medicines: 1 });

    const medicineSet = new Set();

    pharmacies.forEach((pharmacy) => {
      pharmacy.medicines.forEach((med) => {
        if (med.name.toLowerCase().includes(normalizedQuery)) {
          medicineSet.add(med.name);
        }
      });
    });

    return res.status(200).json({
      query: q,
      suggestions: Array.from(medicineSet).slice(0, 10),
    });
  } catch (error) {
    console.error("Error in getMedicineSuggestions:", error.message);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}


module.exports = {
  findNearbyPharmacies,
  getMedicineSuggestions,
};

