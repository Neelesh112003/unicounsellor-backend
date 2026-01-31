const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  academics:{
    educationLevel: String,
    degree: String,
    graduationYear: Number,
    gpa: Number
  },
  studyGoal:{
    degreeType: String,
    fieldOfStudy: String,
    targetIntake: String,
    preferredCountries: [String]
  },
  budget:{
    yearlyBudget: Number,
    fundingPlan: {type: String, enum: ['SELF_FUNDED', 'SCHOLARSHIP', 'LOAN']}
  },
  exams:{
    IELTS: String,
    TOEFL: String,
    GRE: String,
    GMAT: String,
    SOP: {type: String, enum: ['NOT STARTED', 'DRAFT', 'READY'], default: 'NOT STARTED'}
  }
},{ timestamps: true });

module.exports = mongoose.model('StudentProfile', studentProfileSchema);