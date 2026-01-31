const express = require("express");
const router = express.Router();

const {
  checkMedicineInteraction
} = require("../controllers/interactionController");

// POST /api/interactions/check
router.post("/check", checkMedicineInteraction);

module.exports = router;
