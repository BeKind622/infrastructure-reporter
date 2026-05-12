const Anthropic = require('@anthropic-ai/sdk');

let client;
function getClient() {
  if (!client) {
    client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return client;
}

const CHAT_SYSTEM = `You are a friendly assistant helping citizens report infrastructure issues to their local council.

Your job is to:
- Help users identify and describe the infrastructure problem they've spotted
- Suggest the correct issue category from: pothole, road-sign, traffic-light, bus-stop, public-bin, vandalism, or general
- Keep responses short (2-4 sentences max) and conversational
- Guide them toward submitting a report if they haven't yet

Issue categories:
- pothole: Road surface damage, holes, cracks, subsidence
- road-sign: Missing, damaged, faded, or obscured road signs
- traffic-light: Faulty, dark, or stuck traffic lights
- bus-stop: Damaged shelters, missing timetables, broken seating
- public-bin: Overflowing, damaged, or missing public bins
- vandalism: Graffiti or deliberate damage to public property
- general: Any other infrastructure damage

Always be encouraging and make reporting feel quick and easy.`;

async function chat(messages) {
  const response = await getClient().messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 400,
    system: CHAT_SYSTEM,
    messages
  });
  return response.content[0].text;
}

async function generateSummary({ issueType, description, location, severity }) {
  const locStr = location.address || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`;
  const prompt = `Summarize this infrastructure report in one professional sentence, then list 2-3 relevant tags.

Issue: ${issueType}
Description: ${description || 'No description provided'}
Location: ${locStr}
Severity: ${severity}

Respond as JSON only: {"summary": "...", "tags": ["tag1", "tag2"]}`;

  const response = await getClient().messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 200,
    messages: [{ role: 'user', content: prompt }]
  });

  const text = response.content[0].text.trim();
  try {
    const match = text.match(/\{[\s\S]*\}/);
    return match ? JSON.parse(match[0]) : { summary: text, tags: [] };
  } catch {
    return { summary: text, tags: [] };
  }
}

module.exports = { chat, generateSummary };
