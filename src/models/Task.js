const mongoose =require("mongoose");

const taskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: {type: String, required: true},
  status: { type: String, enum: ["PENDING", "COMPLETED"], default:"PENDING"},
  stage:{
    type: String,
    enum: [
      "ONBOARDING",
      "SHORTLISTING",
      "UNIVERSITY_LOCKED",
      "APPLICATION_GUIDANCE"
    ]
  }
},{timestamps: true})

module.exports = mongoose.model("Task", TaskSchema)