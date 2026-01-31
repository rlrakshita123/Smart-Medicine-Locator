const express = require("express");
const router = express.Router();

const {
  findNearbyPharmacies,
  getMedicineSuggestions,
} = require("../controllers/medicineController");

// POST → find nearby pharmacies for a medicine
router.post("/nearby", findNearbyPharmacies);
router.get("/suggestions", getMedicineSuggestions);

module.exports = router;
