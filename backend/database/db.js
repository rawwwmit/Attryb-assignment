const mongoose = require("mongoose");
const { Schema } = mongoose;

mongoose.connect("[connection String]");

/* ===========================
   USER SCHEMA
   =========================== */
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

});

/* ===========================
   OEM SPECS SCHEMA
   =========================== */
// const oemSpecsSchema = new Schema({
//   brand: { type: String, required: true },
//   model: { type: String, required: true },
//   year: { type: Number, required: true },
//   listPrice: { type: Number, required: true },
//   availableColors: [{ type: String }],
//   mileage: { type: Number, required: true },
//   powerBHP: { type: Number, required: true },
//   maxSpeed: { type: Number, required: true }
// });

// /* ===========================
//    MARKETPLACE INVENTORY SCHEMA
//    =========================== */
// const marketplaceInventorySchema = new Schema({
//   dealer: { type: Schema.Types.ObjectId, ref: "User", required: true },
//   oemSpecs: { type: Schema.Types.ObjectId, ref: "OemSpec", required: true },
//   kmsOnOdometer: { type: Number, required: true },
//   majorScratches: { type: Boolean, default: false },
//   originalPaint: { type: Boolean, default: true },
//   accidentsReported: { type: Number, default: 0 },
//   previousBuyers: { type: Number, default: 0 },
//   registrationPlace: { type: String, required: true },
//   carImage: { type: String },
//   title: { type: String },
//   description: [{ type: String }],
//   createdAt: { type: Date, default: Date.now }
// });

/* ===========================
   MODELS
   =========================== */
const User = mongoose.model("User", userSchema);
// const OemSpec = mongoose.model("OemSpec", oemSpecsSchema);
// const MarketplaceInventory = mongoose.model("MarketplaceInventory", marketplaceInventorySchema);

module.exports = {
  User
//   OemSpec,
//   MarketplaceInventory
};
