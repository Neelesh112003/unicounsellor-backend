const User = require("../models/User");        
const StudentProfile = require("../models/StudentProfile");  

exports.getDashboard = async (req, res) => {
  try {
    const userId = req.userId;  
    const [user, profile] = await Promise.all([
      User.findById(userId).select('stage profileCompleted'),     
      StudentProfile.findOne({ userId: userId }).lean()          
    ]);

    if (!profile) {
      return res.status(400).json({
        success: false,
        stage: "ONBOARDING_INCOMPLETE",
        nextAction: "Complete onboarding to continue",
        aiTodos: ["Complete your profile onboarding"]
      });
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Rest of your code remains exactly the same...
    const totalFields = 8;
    let completedFields = 0;

    const academicsComplete = profile.academics?.degree && profile.academics?.gpa;
    if (academicsComplete) completedFields += 2;

    const examsComplete = Object.values(profile.exams || {}).filter(Boolean).length;
    completedFields += Math.min(examsComplete, 3);

    const goalComplete = profile.studyGoal?.fieldOfStudy && profile.studyGoal?.targetIntake;
    if (goalComplete) completedFields += 2;

    if (profile.budget?.yearlyBudget) completedFields += 1;

    const profileStrength = Math.round((completedFields / totalFields) * 100);

    const stageConfig = {
      "PROFILE_COMPLETE": { label: "Stage 2: University Discovery", progress: 25 },
      "SHORTLISTING": { label: "Stage 3: Shortlisting", progress: 50 },
      "UNIVERSITY_LOCKED": { label: "Stage 4: Applications", progress: 75 },
      "APPLICATION_SUBMITTED": { label: "Stage 5: Awaiting Results", progress: 90 }
    };

    const currentStage = stageConfig[user.stage] || stageConfig["PROFILE_COMPLETE"];

    const todos = [];

    if (!academicsComplete) todos.push("Add academic details (GPA, degree)");
    
    if (profile.exams.SOP !== "READY") todos.push("Complete SOP (" + profile.exams.SOP + ")");
    
    if (profile.exams.IELTS && profile.exams.IELTS < "7.0") {
      todos.push("Improve IELTS score (Target: 7.0+)");
    }

    if (user.stage === "PROFILE_COMPLETE") {
      todos.push("Browse universities matching your profile");
      todos.push("Set up IELTS/TOEFL test dates");
    }

    if (user.stage === "SHORTLISTING") {
      todos.push("Compare university deadlines");
      todos.push("Check scholarship eligibility");
    }

    res.status(200).json({
      success: true,
      profileSummary: {
        strength: profileStrength + "%",
        education: profile.academics?.degree || "Not specified",
        targetIntake: profile.studyGoal?.targetIntake || "Not specified", 
        countries: profile.studyGoal?.preferredCountries || [],
        budget: `$${profile.budget?.yearlyBudget?.toLocaleString() || 0}/year`,
        exams: {
          IELTS: profile.exams.IELTS || "Not taken",
          SOP: profile.exams.SOP
        }
      },
      currentStage: {
        label: currentStage.label,
        progress: currentStage.progress
      },
      aiTodos: todos,
      nextAction: todos[0] || "Your profile looks great!"
    });

  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error"
    });
  }
};
