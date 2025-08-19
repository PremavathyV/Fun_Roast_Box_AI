// Mock AI service - Replace with real OpenAI API integration
const ROAST_TEMPLATES = [
  "Oh {name}? More like {name} the walking disappointment! 😂 You're so basic, you make vanilla ice cream look exotic. But hey, at least you're consistently mediocre!",
  "Listen {name}, I've seen more personality in a soggy piece of toast. Your sense of style screams 'I gave up in 2019' and your jokes are drier than the Sahara desert! 🔥",
  "{name}, you're like a participation trophy - everybody gets you, nobody really wants you. Your fashion sense is so outdated, archaeologists want to study it! 💀",
  "Hey {name}! You're living proof that even evolution makes mistakes sometimes. Your personality has all the depth of a puddle in the desert! 🤣",
  "{name}, you're so forgettable, you probably introduce yourself to mirrors. Your life story would be titled 'Meh: The Mediocre Chronicles!' 😭"
];

const COMPLIMENT_TEMPLATES = [
  "{name}, you absolute legend! ✨ Your smile could power a small city and your kindness could heal the world. You're not just awesome - you're LEGENDARY awesome!",
  "Oh my goodness, {name}! 💖 You're like sunshine wrapped in human form. Every room brightens when you enter, and your positive energy is absolutely contagious!",
  "{name}, you magnificent human being! 🌟 You've got the perfect blend of intelligence, charm, and authenticity. The world is genuinely better because you're in it!",
  "Listen {name}, you're straight up magical! ✨ Your creativity knows no bounds, your heart is pure gold, and your potential is absolutely limitless!",
  "{name}, you wonderful soul! 💫 You're the kind of person who restores faith in humanity. Your uniqueness is your superpower, and you wear it beautifully!"
];

export const generateResponse = async (name: string, type: 'roast' | 'compliment'): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));
  
  const templates = type === 'roast' ? ROAST_TEMPLATES : COMPLIMENT_TEMPLATES;
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
  
  return randomTemplate.replace(/{name}/g, name);
};

// Real OpenAI integration (commented out - uncomment and configure for production)
/*
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Note: In production, move this to backend
});

export const generateResponse = async (name: string, type: 'roast' | 'compliment'): Promise<string> => {
  const prompt = type === 'roast' 
    ? `Write a funny, clever roast for someone named "${name}". Make it witty but not mean-spirited. Keep it under 150 words and include emojis.`
    : `Write a genuine, uplifting compliment for someone named "${name}". Make it heartfelt and encouraging. Keep it under 150 words and include emojis.`;

  try {
    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are a witty AI that creates ${type === 'roast' ? 'playful roasts' : 'heartfelt compliments'}. Be creative, funny, and ${type === 'roast' ? 'slightly sarcastic but never cruel' : 'genuinely uplifting'}.`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      model: "gpt-3.5-turbo",
      max_tokens: 200,
      temperature: 0.9
    });

    return completion.choices[0]?.message?.content || "Oops! I'm speechless for once!";
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to generate response');
  }
};
*/