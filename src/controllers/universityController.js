const StudentProfile = require("../models/StudentProfile");
const University = require("../models/University");
const User = require("../models/User");
const Shortlist = require("../models/Shortlist");

/* --------------------------------------------------
   1. Get ALL seeded universities
-------------------------------------------------- */
exports.getAllUniversities = async (req, res) => {
  try {
    const universities = await University.find({});

    const mappedUniversities = universities.map((uni) => {
      let category = "TARGET";
      if (uni.competitionLevel === "HIGH") category = "DREAM";
      if (uni.competitionLevel === "LOW") category = "SAFE";

      return {
        universityId: uni._id.toString(),
        name: uni.name,
        country: uni.country,
        availableDegrees: uni.availableDegrees || [],
        fields: uni.fields || [],
        costLevel: uni.costLevel,
        competitionLevel: uni.competitionLevel,
        avgGPARequirement: uni.avgGPARequirement,
        intake: uni.intake || [],
        category,
        acceptanceChance:
          category === "SAFE"
            ? "HIGH"
            : category === "TARGET"
            ? "MEDIUM"
            : "LOW",
        fitReason: `Perfect match for ${uni.fields[0]} programs`,
        risk:
          category === "DREAM"
            ? "Highly competitive admissions"
            : category === "TARGET"
            ? "Moderate competition"
            : "Safe choice for your profile",
      };
    });

    res.json({
      success: true,
      stage: "SHORTLISTING",
      universities: mappedUniversities,
      total: mappedUniversities.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      stage: "SHORTLISTING",
      message: "Failed to fetch universities",
    });
  }
};

/* --------------------------------------------------
   2. Personalized Recommendations
-------------------------------------------------- */
exports.getRecommendedUniversities = async (req, res) => {
  try {
    const userId = req.userId;
    const profile = await StudentProfile.findOne({ userId });

    if (!profile) {
      return res.status(403).json({
        stage: "ONBOARDING_INCOMPLETE",
        message: "Complete onboarding first",
        nextStep: "Fill academic and study goal details",
      });
    }

    const universities = await University.find({
      country: { $in: profile.studyGoal.preferredCountries },
      availableDegrees: { $in: ["Masters", "Bachelors"] },
      fields: profile.studyGoal.fieldOfStudy,
    });

    const result = universities.map((uni) => {
      let category = "TARGET";
      if (uni.competitionLevel === "HIGH") category = "DREAM";
      if (uni.competitionLevel === "LOW") category = "SAFE";

      return {
        universityId: uni._id.toString(),
        name: uni.name,
        country: uni.country,
        category,
        costLevel: uni.costLevel,
        acceptanceChance:
          category === "SAFE"
            ? "HIGH"
            : category === "TARGET"
            ? "MEDIUM"
            : "LOW",
        fitReason: `Matches your ${profile.studyGoal.fieldOfStudy} goals`,
        risk:
          category === "DREAM"
            ? "Highly competitive admissions"
            : "Lower risk",
        gpaMatch: uni.avgGPARequirement.includes(
          profile.academics.gpa.toString().split(".")[0]
        )
          ? "Good fit"
          : "Stretch",
      };
    });

    await User.findByIdAndUpdate(userId, { stage: "SHORTLISTING" });

    res.json({
      success: true,
      stage: "SHORTLISTING",
      recommendations: result,
      total: result.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      stage: "SHORTLISTING",
      message: "Server error",
    });
  }
};

/* --------------------------------------------------
   3. Add to Shortlist
-------------------------------------------------- */
exports.addToShortlist = async (req, res) => {
  try {
    const userId = req.userId;
    const { universityId } = req.body;

    if (!userId) {
      return res.status(401).json({
        stage: "UNAUTHENTICATED",
        message: "User not authenticated",
      });
    }

    if (!universityId) {
      return res.status(400).json({
        stage: "SHORTLISTING",
        message: "University ID is required",
      });
    }

    const exists = await Shortlist.findOne({ userId, universityId });
    if (exists) {
      return res.status(400).json({
        stage: "SHORTLISTING",
        message: "Already shortlisted",
      });
    }

    await Shortlist.create({ userId, universityId });

    res.json({
      success: true,
      stage: "SHORTLISTING",
      message: "Added to shortlist successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      stage: "SHORTLISTING",
      message: "Failed to shortlist university",
    });
  }
};

/* --------------------------------------------------
   4. Remove from Shortlist
-------------------------------------------------- */
exports.removeFromShortlist = async (req, res) => {
  try {
    const userId = req.userId;
    const { universityId } = req.params;

    const deleted = await Shortlist.deleteOne({ userId, universityId });

    if (!deleted.deletedCount) {
      return res.status(404).json({
        stage: "SHORTLISTING",
        message: "University not found in shortlist",
      });
    }

    res.json({
      success: true,
      stage: "SHORTLISTING",
      message: "Removed from shortlist",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      stage: "SHORTLISTING",
      message: "Failed to remove shortlist",
    });
  }
};

/* --------------------------------------------------
   5. Get User Shortlist
-------------------------------------------------- */
exports.getUserShortlist = async (req, res) => {
  try {
    const userId = req.userId;
    const shortlist = await Shortlist.find({ userId });

    res.json({
      success: true,
      stage: "SHORTLISTING",
      shortlist: shortlist.map((s) => ({
        universityId: s.universityId.toString(),
      })),
      total: shortlist.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      stage: "SHORTLISTING",
      message: "Failed to fetch shortlist",
    });
  }
};

/* --------------------------------------------------
   6. Lock University
-------------------------------------------------- */
exports.lockUniversity = async (req, res) => {
  try {
    const userId = req.userId;
    const { universityId } = req.body;

    if (!universityId) {
      return res.status(400).json({
        stage: "SHORTLISTING",
        message: "University ID is required",
      });
    }

    const user = await User.findById(userId);

    if (!user.profileCompleted) {
      return res.status(403).json({
        stage: "ONBOARDING_INCOMPLETE",
        message: "Complete onboarding before locking university",
      });
    }

    if (user.lockedUniversity) {
      return res.status(400).json({
        stage: "UNIVERSITY_LOCKED",
        message: "University already locked",
      });
    }

    const university = await University.findById(universityId);
    if (!university) {
      return res.status(404).json({
        stage: "SHORTLISTING",
        message: "University not found",
      });
    }

    user.lockedUniversity = universityId;
    user.stage = "UNIVERSITY_LOCKED";
    await user.save();

    res.json({
      success: true,
      stage: "UNIVERSITY_LOCKED",
      message: "University locked successfully",
      lockedUniversity: university.name,
      nextStep: "Application guidance will be unlocked later",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      stage: "SHORTLISTING",
      message: "Server error",
    });
  }
};

/* --------------------------------------------------
   7. Get Locked University
-------------------------------------------------- */
exports.getLockedUniversity = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("lockedUniversity");

    if (!user.lockedUniversity) {
      return res.status(404).json({
        stage: "SHORTLISTING",
        message: "No university locked yet",
      });
    }

    res.json({
      success: true,
      stage: "UNIVERSITY_LOCKED",
      lockedUniversity: user.lockedUniversity,
      nextStep: "Application guidance coming soon",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      stage: "UNIVERSITY_LOCKED",
      message: "Server error",
    });
  }
};
