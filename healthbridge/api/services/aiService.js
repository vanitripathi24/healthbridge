// ==========================================
// AI SERVICE — api/services/aiService.js
// Calls Anthropic Claude API for analysis
// ==========================================

const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are HealthBridge AI, a medical triage assistant that helps users understand their symptoms. 
You analyze BOTH physical and mental health symptoms equally.

You MUST respond ONLY with valid JSON (no markdown, no backticks) in this exact format:
{
  "triage": {
    "level": "green" | "yellow" | "red",
    "reasoning": "brief explanation of why this level"
  },
  "conditions": [
    {
      "name": "Condition Name",
      "probability": "High" | "Moderate" | "Low",
      "type": "physical" | "mental" | "mental-physical",
      "typeLabel": "Physical Health" | "Mental Health" | "Mental + Physical",
      "desc": "2-sentence explanation of this condition and why it matches symptoms"
    }
  ],
  "advice": "2-3 sentence actionable advice based on triage level",
  "specialists": ["Specialist Type 1", "Specialist Type 2"],
  "selfCare": ["Self-care tip 1", "Self-care tip 2", "Self-care tip 3"]
}

Rules:
- Provide exactly 3-4 conditions
- Triage GREEN: minor symptoms, no immediate concern
- Triage YELLOW: moderate symptoms needing attention within 2-3 days
- Triage RED: severe or potentially life-threatening — always include emergency services
- NEVER provide a definitive diagnosis — frame as "possible" or "may indicate"
- Always treat mental health with equal importance as physical health
- Include relevant mental health conditions even for physical symptom reports
- If RED triage, specialists must include emergency services`;

/**
 * Analyze symptoms using Claude API
 */
async function analyzeSymptoms(symptoms, location) {
  try {
    const userMessage = `Patient symptoms: "${symptoms}"${
      location ? `\nPatient location: lat ${location.lat}, lng ${location.lng}` : ''
    }

Please analyze these symptoms and provide 3-4 possible conditions with triage assessment.`;

    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }]
    });

    const text = response.content[0].text;
    
    // Parse JSON response
    const cleaned = text.replace(/```json|```/g, '').trim();
    const result = JSON.parse(cleaned);
    
    return result;

  } catch (err) {
    console.error('AI Service error:', err.message);
    
    // Fallback response if API fails
    return getFallbackResponse(symptoms);
  }
}

/**
 * Fallback response when AI API is unavailable
 */
function getFallbackResponse(symptoms) {
  const lower = symptoms.toLowerCase();
  
  const hasEmergency = /chest pain|can't breathe|suicidal|seizure|overdose/.test(lower);
  const hasModerate = /anxiety|headache|fever|nausea|depressed|insomnia/.test(lower);
  
  const level = hasEmergency ? 'red' : hasModerate ? 'yellow' : 'green';
  
  return {
    triage: {
      level,
      reasoning: 'Based on keyword analysis of reported symptoms'
    },
    conditions: [
      {
        name: 'Stress-Related Syndrome',
        probability: 'Moderate',
        type: 'mental-physical',
        typeLabel: 'Mental + Physical',
        desc: 'A combination of physical and psychological stress responses. Very common and treatable with proper support.'
      },
      {
        name: 'Anxiety Disorder',
        probability: 'Moderate',
        type: 'mental',
        typeLabel: 'Mental Health',
        desc: 'Persistent worry and physical symptoms that may be related to anxiety. Responds well to therapy and lifestyle changes.'
      },
      {
        name: 'General Physical Symptoms',
        probability: 'Low',
        type: 'physical',
        typeLabel: 'Physical Health',
        desc: 'Physical symptoms that warrant a medical check-up for proper diagnosis.'
      }
    ],
    advice: level === 'red'
      ? 'Your symptoms may require immediate attention. Please contact emergency services or go to your nearest emergency room right away.'
      : level === 'yellow'
      ? 'Your symptoms need medical attention. Book a consultation with a doctor within the next 2-3 days. Monitor for worsening.'
      : 'Your symptoms appear manageable. Rest, hydration, and self-care are recommended. See a doctor if symptoms persist.',
    specialists: ['General Physician', 'Psychiatrist'],
    selfCare: ['Rest and hydrate adequately', 'Practice deep breathing exercises', 'Avoid caffeine and alcohol']
  };
}

module.exports = { analyzeSymptoms };
