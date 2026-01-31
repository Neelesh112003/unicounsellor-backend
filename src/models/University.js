const mongoose = require("mongoose");

const universitySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    country: { type: String, required: true },

    availableDegrees: [String], 
    fields: [String], 

    costLevel: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      required: true
    },

    competitionLevel: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      required: true
    },

    avgGPARequirement: String, 
    intake: [String] 
  },
  { timestamps: true }
);

module.exports = mongoose.model("University", universitySchema);
