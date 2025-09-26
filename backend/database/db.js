const mongoose= require('mongoose');
mongoose.connect("mongodb+srv://tosharbhardwaj10:Toshar10@cluster0.4ubjx.mongodb.net/attryb")

const userSchema = new Schema({
    name: {type: String, reqired: true},
    email: {type: String, reqired: true,unique: true},
    password: {type: String, reqired: true},
    role: {type: String, enum: ["dealer","buyer","admin"],default: "buyer"},
    
})

const oemSpecsSchema = new Schema({
  brand: { type: String, required: true },        // Honda, BMW etc.
  model: { type: String, required: true },        // City, X5 etc.
  year: { type: Number, required: true },         // Model year
  listPrice: { type: Number, required: true },    // Price when new
  availableColors: [{ type: String }],            // ["Red", "Blue", "Black"]
  mileage: { type: Number, required: true },      // in km/l
  powerBHP: { type: Number, required: true },     // e.g. 120
  maxSpeed: { type: Number, required: true }      // e.g. 220
});

const marketplaceInventorySchema = new Schema({
  dealer: { type: Schema.Types.ObjectId, ref: "User", required: true },
  oemSpecs: { type: Schema.Types.ObjectId, ref: "OEM_Specs", required: true },
  kmsOnOdometer: { type: Number, required: true },
  majorScratches: { type: Boolean, default: false },
  originalPaint: { type: Boolean, default: true },
  accidentsReported: { type: Number, default: 0 },
  previousBuyers: { type: Number, default: 0 },
  registrationPlace: { type: String, required: true },
  carImage: { type: String },                     // image URL
  title: { type: String },                        // short title
  description: [{ type: String }],                // bullet points
  createdAt: { type: Date, default: Date.now }
});
const user=mongoose.model('User',userSchema);
const oemSpecs =mongoose.model('OemSpec',oemSpecsSchema);
const marketplaceSch = mongoose.model('marketPlace',marketplaceInventorySchema);

module.exports={
    user,
    oemSpecs,
    marketplaceSch
}