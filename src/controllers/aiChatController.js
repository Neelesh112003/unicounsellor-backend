const StudentProfile = require("../models/StudentProfile");
const University = require("../models/University");
const { chatWithCounsellor } = require("../services/huggingFaceClient");

exports.chatWithAI = async (req, res) => {
  try {
    const userId = req.userId;
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({ reply: "Please ask a question." });
    }

    const profile = await StudentProfile.findOne({ userId });
    if (!profile) {
      return res.status(403).json({
        reply: "Please complete onboarding so I can guide you properly."
      });
    }

    const universities = await University.find({
      country: { $in: profile.studyGoal.preferredCountries },
      fields: profile.studyGoal.fieldOfStudy
    }).limit(5);

    const contextUnis = universities.map(u => ({
      name: u.name,
      competitionLevel: u.competitionLevel,
      costLevel: u.costLevel
    }));

    const reply = await chatWithCounsellor({
      profile: profile.toObject(),
      universities: contextUnis,
      userMessage: message,
      stage: "CHAT"
    });

    res.json({ success: true, reply });

  } catch (err) {
    console.error("AI Chat Error:", err);
    res.status(500).json({
      reply: "AI counsellor is unavailable right now."
    });
  }
};