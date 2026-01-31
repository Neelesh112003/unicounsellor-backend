// src/services/huggingFaceClient.js
const axios = require("axios");

const HF_API_KEY = process.env.HF_API_KEY; // Keep for future

// 🔴 DISABLE HF COMPLETELY - Use smart rule-based responses
exports.getCounsellorInsight = async ({ profile, universities, stage }) => {
  // Use your actual universities data!
  const uniList = universities.map(u => 
    `${u.name} (${u.category} - ${u.acceptanceChance} chance)`
  ).join('\n• ');

  return `🎯 **Your University Shortlist**
• ${uniList}

💡 With your ${profile.academics?.gpa || 'GPA'} and ${profile.studyGoal?.fieldOfStudy}, you have solid options. 
Start with TARGET schools like ${universities.find(u => u.category === 'TARGET')?.name || 'mid-tier universities'}, then add SAFE backups. 
Next step: Pick one university to lock in!`;
};

exports.chatWithCounsellor = async ({ profile, universities, userMessage, stage }) => {
  const msg = userMessage.toLowerCase();
  
  // Smart responses based on actual profile + universities
  if (msg.includes('universit') || msg.includes('recommend')) {
    const uniList = universities.slice(0, 3).map(u => u.name).join(', ');
    return `Based on your ${profile.academics?.gpa} GPA and ${profile.studyGoal?.fieldOfStudy}, I recommend:
• ${uniList}
These match your profile well. Want details on any specific one?`;
    
  } else if (msg.includes('strength')) {
    return `Your strengths: ${profile.academics?.gpa > 3.0 ? 'Competitive GPA' : 'Solid academics'}, clear focus on ${profile.studyGoal?.fieldOfStudy}, and ${profile.studyGoal?.preferredCountries?.[0]} preference. These give you good options globally.`;
    
  } else if (msg.includes('weak') || msg.includes('improve')) {
    return `Focus on: Strong SOP, 2-3 recommendation letters, and research deadlines for ${universities[0]?.name || 'your target schools'}. Your academics are the foundation - build standout application materials next.`;
    
  } else {
    return `Great question! For your ${profile.studyGoal?.fieldOfStudy} journey targeting ${profile.studyGoal?.preferredCountries?.[0]}, prioritize universities matching your ${profile.academics?.gpa} GPA range. What specific aspect can I help with?`;
  }
};
