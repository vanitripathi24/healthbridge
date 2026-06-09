// ==========================================
// TRIAGE ENGINE — src/components/triage.js
// Determines Green / Yellow / Red status
// ==========================================

const TriageEngine = {
  // Keywords that indicate different severity levels
  redKeywords: [
    'chest pain', 'can\'t breathe', 'cannot breathe', 'difficulty breathing',
    'suicidal', 'suicide', 'want to die', 'kill myself', 'heart attack',
    'stroke', 'seizure', 'unconscious', 'severe bleeding', 'overdose',
    'numbness in arm', 'sudden vision loss', 'severe headache suddenly',
    'crushing pain', 'fainting', 'loss of consciousness', 'paralysis',
    'severe allergic', 'anaphylaxis', 'choking', 'not breathing',
    'hallucinating', 'psychosis', 'manic episode severe', 'self harm now',
    'severe chest tightness', 'arm pain', 'jaw pain', 'sudden confusion',
    'slurred speech', 'face drooping', 'coughing blood', 'blood in urine severe'
  ],

  yellowKeywords: [
    'anxiety', 'anxious', 'depressed', 'depression', 'stress', 'stressed',
    'headache', 'migraine', 'fever', 'fatigue', 'tired', 'exhausted',
    'nausea', 'vomiting', 'stomach pain', 'back pain', 'joint pain',
    'insomnia', 'can\'t sleep', 'sleep problems', 'dizziness', 'dizzy',
    'rash', 'skin rash', 'swelling', 'inflammation', 'cough', 'sore throat',
    'mood swings', 'irritable', 'panic attack', 'social anxiety',
    'loss of appetite', 'weight loss', 'weight gain', 'constipation',
    'diarrhea', 'bloating', 'acid reflux', 'heartburn', 'blood pressure',
    'high bp', 'palpitations', 'shortness of breath mild', 'memory problems',
    'concentration issues', 'feeling hopeless', 'sad', 'burnout',
    'chronic pain', 'numbness', 'tingling', 'frequent urination'
  ],

  greenKeywords: [
    'slight headache', 'mild cold', 'minor cough', 'little tired', 'slightly tired',
    'minor stress', 'feeling okay but', 'small rash', 'minor ache',
    'feel fine but', 'generally well', 'healthy but', 'slight anxiety',
    'bit anxious', 'mild fatigue', 'minor discomfort'
  ],

  /**
   * Determine triage level from symptom text
   * @param {string} symptoms - raw user input
   * @returns {{ level: 'green'|'yellow'|'red', score: number }}
   */
  assess(symptoms) {
    const lower = symptoms.toLowerCase();

    // Check RED first (highest priority)
    const redMatches = this.redKeywords.filter(k => lower.includes(k));
    if (redMatches.length > 0) {
      return { level: 'red', score: 95, matches: redMatches };
    }

    // Check duration/severity modifiers that escalate yellow → red
    const severe = /severe|extreme|worst|unbearable|can'?t\s+(?:move|stand|function)|emergency/i.test(lower);
    const duration3Plus = /(\d+)\s*(week|month|year)/i.test(lower) ||
      /for\s+(weeks|months|years)/i.test(lower);

    // Check YELLOW
    const yellowMatches = this.yellowKeywords.filter(k => lower.includes(k));

    if (yellowMatches.length > 0) {
      if (severe && yellowMatches.length >= 2) {
        return { level: 'red', score: 80, matches: yellowMatches };
      }
      if (severe || duration3Plus || yellowMatches.length >= 3) {
        return { level: 'yellow', score: 65, matches: yellowMatches };
      }
      return { level: 'yellow', score: 45, matches: yellowMatches };
    }

    // Check GREEN
    const greenMatches = this.greenKeywords.filter(k => lower.includes(k));
    if (greenMatches.length > 0) {
      return { level: 'green', score: 15, matches: greenMatches };
    }

    // Default yellow if symptoms mentioned but not categorized
    if (symptoms.trim().length > 20) {
      return { level: 'yellow', score: 40, matches: [] };
    }

    return { level: 'green', score: 10, matches: [] };
  },

  /**
   * Get display config for a triage level
   */
  getConfig(level) {
    const configs = {
      green: {
        icon: '🟢',
        label: 'All Clear — Green',
        desc: 'Your symptoms appear mild or manageable. A few self-care steps should help. No immediate medical attention needed.',
        color: 'green',
        urgency: 'Self-care advised'
      },
      yellow: {
        icon: '🟡',
        label: 'Attention Needed — Yellow',
        desc: 'Your symptoms are manageable but need monitoring. Book a consultation within 2–3 days to be safe.',
        color: 'yellow',
        urgency: 'Consult within 2–3 days'
      },
      red: {
        icon: '🔴',
        label: 'Urgent — Red Alert',
        desc: 'Your symptoms may indicate a serious condition requiring immediate medical attention. Please seek help now.',
        color: 'red',
        urgency: 'Seek help immediately'
      }
    };
    return configs[level] || configs.yellow;
  }
};

// Export for use in other modules
window.TriageEngine = TriageEngine;
