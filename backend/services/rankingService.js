

function normalize(values) {
  const max = Math.max(...values);
  return values.map(v => (max === 0 ? 0 : v / max));
}

function computeSmartScores(results) {
  if (!results || results.length === 0) return [];

  // Extract raw values
  const distanceValues = results.map(r =>
    r.distance === 0 ? 0.001 : 1 / r.distance
  );
  const priceValues = results.map(r =>
    r.medicine?.price ? 1 / r.medicine.price : 0
  );
  const stockValues = results.map(r =>
    r.medicine?.quantity || 0
  );

  // Normalize values between 0 and 1
  const normDistance = normalize(distanceValues);
  const normPrice = normalize(priceValues);
  const normStock = normalize(stockValues);

  // Compute smartScore
  return results.map((result, index) => {
    const smartScore =
      0.4 * normDistance[index] +
      0.3 * normPrice[index] +
      0.3 * normStock[index];

    return {
      ...result,
      smartScore: Number(smartScore.toFixed(3))
    };
  });
}

function rankByDistance(results) {
  return [...results]
    .sort((a, b) => a.distance - b.distance)
    .map((item, index) => ({
      ...item,
      rank: index + 1
    }));
}

function rankBySmartScore(results) {
  const scoredResults = computeSmartScores(results);

  return scoredResults
    .sort((a, b) => b.smartScore - a.smartScore)
    .map((item, index) => ({
      ...item,
      rank: index + 1
    }));
}

module.exports = {
  rankByDistance,
  rankBySmartScore
};
