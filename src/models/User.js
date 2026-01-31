const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  stage:{
    type: String,
    enum: [
      "UNAUTHENTICATED",
      "ONBOARDING_INCOMPLETE",
      "PROFILE_COMPLETE",
      "SHORTLISTING",
      "UNIVERSITY_LOCKED",
      "APPLICATION_GUIDANCE"
    ],
    default: "UNAUTHENTICATED"
  },
  lockedUniversity: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "University",
  default: null
},
  profileCompleted: { type: Boolean, default: false }},
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);