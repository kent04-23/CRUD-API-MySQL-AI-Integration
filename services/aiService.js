export async function getAIResponse(text) {
  try {
    const moodLower = text.toLowerCase();
    
    if (moodLower.includes("sad") || moodLower.includes("depressed")) {
      return "It's okay to feel this way. Remember, seeking support is a sign of strength.";
    } else if (moodLower.includes("anxious") || moodLower.includes("overwhelmed")) {
      return "Remember to pause, breathe, and take things one step at a time.";
    } else if (moodLower.includes("happy") || moodLower.includes("joyful")) {
      return "That's wonderful! Keep nurturing these positive feelings.";
    } else if (moodLower.includes("stressed") || moodLower.includes("exam")) {
      return "You've overcome challenges before. Break tasks into smaller steps.";
    } else if (moodLower.includes("tired") || moodLower.includes("exhausted")) {
      return "Rest is productive too. Make sure to take care of yourself.";
    } else {
      return "Your feelings matter. Be kind to yourself today.";
    }
  } catch (error) {
    return "AI service unavailable. Please take care of yourself.";
  }
}
