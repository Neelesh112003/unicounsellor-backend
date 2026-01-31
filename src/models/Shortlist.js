const mongoose = require("mongoose");

const shortlistSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  universityId: { 
    type: String,  
    required: true 
  }
}, { timestamps: true });

module.exports = mongoose.model('Shortlist', shortlistSchema);
