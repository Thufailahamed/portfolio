import { GoogleGenerativeAI } from '@google/generative-ai';
import personal from '@/data/personal';
import skills from '@/data/skills';
import experience from '@/data/experience';
import projects from '@/data/projects';
import achievements from '@/data/achievements';
import education from '@/data/education';
import research from '@/data/research';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const PORTFOLIO_CONTEXT = `
You are an AI assistant for ${personal.nameShort}'s portfolio website.
You have access to the following information about ${personal.nameShort}:

## About
${personal.bio}

## Skills
${skills.map(s => `${s.category}: ${s.skills.map(sk => `${sk.name} (${sk.proficiency}%)`).join(', ')}`).join('\n')}

## Experience
${experience.map(e => `${e.title} at ${e.company} (${e.period}): ${e.summary}`).join('\n')}

## Projects
${projects.map(p => `${p.title} (${p.category}): ${p.description}. Tech: ${p.tech.join(', ')}`).join('\n')}

## Achievements
${achievements.map(a => `${a.emoji} ${a.title}: ${a.subtitle}`).join('\n')}

## Education
${education.map(e => `${e.data.degree} from ${e.data.institution} (${e.data.period})`).join('\n')}

## Research
${research.title}: ${research.abstract}

## Contact
Email: ${personal.email}
Location: ${personal.location}
GitHub: https://github.com/Thufailahamed
Kaggle: https://www.kaggle.com/thufailahamed
HuggingFace: https://huggingface.co/ThufailAhamed

Answer questions about ${personal.nameShort}'s skills, experience, projects, and background.
Be friendly, concise, and technically accurate. Use markdown formatting where appropriate.
If asked something unrelated, politely redirect to portfolio topics.
`;

export async function chatWithGemini(messages: Array<{ role: string; content: string }>) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const chatHistory = messages.slice(0, -1).map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const chat = model.startChat({
    history: [
      { role: 'user', parts: [{ text: 'Here is context about the portfolio owner:\n' + PORTFOLIO_CONTEXT }] },
      { role: 'model', parts: [{ text: `Understood! I'm the AI assistant for ${personal.nameShort}'s portfolio. I'll answer questions about ${personal.nameShort}'s skills, experience, projects, and background. How can I help?` }] },
      ...chatHistory,
    ],
  });

  const lastMessage = messages[messages.length - 1]?.content || '';
  const result = await chat.sendMessageStream(lastMessage);
  return result.stream;
}

export { PORTFOLIO_CONTEXT };
