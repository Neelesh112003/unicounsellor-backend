const User = require("../models/User");
const StudentProfile = require("../models/StudentProfile");

exports.createOrUpdateProfile = async (req, res, next) => {
  try {
    const userId = req.user._id;
    
    const { academics, studyGoal, budget, exams } = req.body;

    let profile = await StudentProfile.findOne({ userId: userId });

    if (profile) {
      profile.academics = academics;
      profile.studyGoal = studyGoal;
      profile.budget = budget;
      profile.exams = exams;
    } else {
      profile = new StudentProfile({
        userId,
        academics,
        studyGoal,
        budget,
        exams
      });
    }
    await profile.save();

    await User.findByIdAndUpdate(
  userId, 
  { profileCompleted: true, stage: "PROFILE_COMPLETE" },
  { new: true }
  
);

  const [user, updatedProfile] = await Promise.all([
      User.findById(userId).select('stage profileCompleted'),
      StudentProfile.findOne({ userId }).lean()
    ]);

    res.status(200).json({
      msg: "Onboarding Completed Successsfully",
      stage: user?.stage || "PROFILE_COMPLETE" || true, ...updatedProfile._doc
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};

exports.getProfile = async (req, res, next) => {
  try {
      const userId = req.user._id;  // NOT req.userId
    
    const [user, profile] = await Promise.all([
      User.findById(userId).select('stage profileCompleted'),
      StudentProfile.findOne({ userId })
    ]);

    if (!profile) {
      return res.status(404).json({ 
        msg: "Profile not found",
        stage: user?.stage || "ONBOARDING_INCOMPLETE"
      });
    }

    res.json({
      stage: user?.stage || "PROFILE_COMPLETE",  // ✅ Dashboard needs this!
      profileCompleted: user?.profileCompleted || true,
      ...profile._doc  // All profile data (academics, studyGoal, etc.)
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};
