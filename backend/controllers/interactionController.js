const interactions = require("../data/medicineInteractions.json");

function normalizeMedicine(name) {
  return name.toLowerCase().trim();
}

const checkMedicineInteraction = (req, res) => {
  const { medicine1, medicine2 } = req.body;

  if (!medicine1 || !medicine2) {
    return res.status(400).json({
      success: false,
      message: "Please provide two medicine names"
    });
  }

  const normalizedPair = [
    normalizeMedicine(medicine1),
    normalizeMedicine(medicine2)
  ].sort();

  const interaction = interactions.find((item) => {
    return (
      item.medicines[0] === normalizedPair[0] &&
      item.medicines[1] === normalizedPair[1]
    );
  });
  if (interaction) {
    return res.status(200).json({
      success: true,
      data: {
        medicines: interaction.medicines,
        riskLevel: interaction.riskLevel,
        explanation: interaction.explanation,
        advice: interaction.advice || null
      }
    });
  }
  return res.status(200).json({
    success: true,
    data: {
      medicines: normalizedPair,
      riskLevel: "safe",
      explanation: "No known interaction found in our database for this combination.",
      advice: "Consult a healthcare professional if you are unsure."
    }
  });
};

module.exports = { checkMedicineInteraction };
