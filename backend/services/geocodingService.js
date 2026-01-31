const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocodingClient = mbxGeocoding({
  accessToken: process.env.MAP_TOKEN,
});

/**
 * Converts area + pincode into latitude & longitude using Mapbox
 * @param {string} area
 * @param {string} pincode
 * @returns {Object} { latitude, longitude }
 */
async function getCoordinates(area, pincode) {
  try {
    const query = `${area} ${pincode}, Bangalore, India`;

    const response = await geocodingClient
      .forwardGeocode({
        query,
        limit: 1,
      })
      .send();

    if (!response.body.features.length) {
      throw new Error("Location not found");
    }

    const [longitude, latitude] =
      response.body.features[0].geometry.coordinates;

    return { latitude, longitude };
  } catch (error) {
    console.error("Geocoding error:", error.message);
    throw error;
  }
}

module.exports = { getCoordinates };
