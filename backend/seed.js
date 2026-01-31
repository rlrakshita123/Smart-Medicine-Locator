const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
require("dotenv").config();

const Pharmacy = require("./models/Pharmacy");

// Clean price like "₹133.93" -> 133.93
const cleanPrice = (priceStr) => {
  if (!priceStr) return 0;
  return Number(priceStr.replace("₹", "").trim());
};

// Utility to shuffle array
const shuffleArray = (array) => {
  return [...array].sort(() => 0.5 - Math.random());
};

const seedDatabase = async () => {
  try {
    // 1️⃣ Connect DB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding");

    // 2️⃣ Clear old data
    await Pharmacy.deleteMany();

    // 3️⃣ Read medicines.csv
    const medicines = [];
    const medicinesPath = path.join(__dirname, "data", "medicines.csv");

    await new Promise((resolve, reject) => {
      fs.createReadStream(medicinesPath)
        .pipe(csv())
        .on("data", (row) => {
          if (row.product_name && row.product_price) {
            medicines.push({
              name: row.product_name.trim(),
              price: cleanPrice(row.product_price),
            });
          }
        })
        .on("end", resolve)
        .on("error", reject);
    });

    console.log(`Loaded ${medicines.length} medicines`);

    // 4️⃣ FORCE-COMMON medicines (brand + generic keywords)
    const FORCE_KEYWORDS = [
      "paracetamol",
      "dolo",
      "crocin",
      "imol",
      "ibuprofen",
    ];

    const forcedCommonMedicines = medicines.filter((med) =>
      FORCE_KEYWORDS.some((keyword) =>
        med.name.toLowerCase().includes(keyword)
      )
    );

    console.log(
      `Found ${forcedCommonMedicines.length} forced common medicines`
    );

    // fallback common medicines (for overlap)
    const fallbackCommonMedicines = medicines.slice(0, 200);

    // 5️⃣ Read pharmacies.json
    const pharmaciesPath = path.join(__dirname, "data", "pharmacies.json");
    const pharmaciesMaster = JSON.parse(
      fs.readFileSync(pharmaciesPath, "utf-8")
    );

    // 6️⃣ Build pharmacy inventory (30–40 medicines each)
    const pharmaciesToInsert = pharmaciesMaster.map((pharmacy) => {
      // a) FORCE include medicines for each keyword
      const forcedSelection = FORCE_KEYWORDS.map((keyword) => {
        const matches = forcedCommonMedicines.filter((med) =>
          med.name.toLowerCase().includes(keyword)
        );
        return matches.length
          ? matches[Math.floor(Math.random() * matches.length)]
          : null;
      }).filter(Boolean);

      // b) Add other common medicines
      const commonSelection = shuffleArray(fallbackCommonMedicines).slice(0, 10);

      // c) Add random medicines for variety
      const randomSelection = shuffleArray(medicines).slice(
        0,
        15 + Math.floor(Math.random() * 11) // 15–25
      );

      // d) Merge + remove duplicates
      const combined = [
        ...new Map(
          [...forcedSelection, ...commonSelection, ...randomSelection].map(
            (m) => [m.name, m]
          )
        ).values(),
      ];

      return {
        name: pharmacy.name,
        location: {
          latitude: pharmacy.latitude,
          longitude: pharmacy.longitude,
        },
        medicines: combined.map((med) => ({
          name: med.name,
          price: med.price,
          quantity: Math.floor(Math.random() * 50) + 1,
        })),
      };
    });

    // 7️⃣ Insert into DB
    await Pharmacy.insertMany(pharmaciesToInsert);
    console.log(
      "Database seeded: all pharmacies contain Paracetamol/Dolo/Crocin/Imol/Ibuprofen"
    );

    process.exit();
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
};

seedDatabase();
