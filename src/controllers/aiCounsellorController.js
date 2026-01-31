const User = require("../models/User");
const StudentProfile = require("../models/StudentProfile");
const University = require("../models/University");
const { getCounsellorInsight } = require("../services/huggingFaceClient");

exports.aiCounsellor = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);
    const profile = await StudentProfile.findOne({ userId });

    /* ------------------ STAGE CHECKS ------------------ */

    if (!profile) {
      return res.status(403).json({
        stage: "ONBOARDING_INCOMPLETE",
        message: "Complete onboarding first",
        nextStep: "Fill academic and study goal details"
      });
    }

    if (user.lockedUniversity) {
      return res.json({
        stage: "UNIVERSITY_LOCKED",
        message: "University already locked",
        nextStep: "Application guidance will be unlocked later"
      });
    }

    if (!profile.studyGoal?.preferredCountries?.length) {
  return res.status(403).json({
    reply: "Please set your preferred countries in profile first."
  });
}

    /* ------------------ FETCH UNIVERSITIES ------------------ */

    const universities = await University.find({
      country: { $in: profile.studyGoal.preferredCountries },
      fields: profile.studyGoal.fieldOfStudy
    }).limit(5);

    const recommendations = universities.map((uni) => {
      let category = "TARGET";
      if (uni.competitionLevel === "HIGH") category = "DREAM";
      if (uni.competitionLevel === "LOW") category = "SAFE";

      return {
        name: uni.name,
        category,
        costLevel: uni.costLevel,
        acceptanceChance:
          category === "SAFE"
            ? "HIGH"
            : category === "TARGET"
            ? "MEDIUM"
            : "LOW"
      };
    });

    /* ------------------ AI CALL ------------------ */

    const aiInsight = await getCounsellorInsight({
  profile: profile.toObject(),
  universities: recommendations,
  stage: "shortlisting"
});


    await User.findByIdAndUpdate(userId, { stage: "SHORTLISTING" });

    res.json({
      success: true,
      stage: "SHORTLISTING",
      aiInsight,
      recommendations,
      nextStep: "Review universities and lock one"
    });

  } catch (error) {
    console.error("AI Counsellor Error:", error);
    res.status(500).json({
      stage: "SHORTLISTING",
      message: "AI counsellor failed"
    });
  }
};
