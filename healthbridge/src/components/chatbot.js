// ==========================================
// CHATBOT — src/components/chatbot.js
// Main orchestration: chat UI + AI analysis
// ==========================================

// ── State ──────────────────────────────────
let chatOpen = false;
let isAnalyzing = false;
let locationShared = false;

// ── Symptom → Condition knowledge base ────
// This runs client-side as a fallback; ideally replace with API call
const SymptomAnalyzer = {
  conditions: {
    // Mental health
    anxiety: {
      name: 'Generalized Anxiety Disorder (GAD)',
      type: 'mental',
      typeLabel: 'Mental Health',
      desc: 'Persistent, excessive worry about various things. Common with sleep issues, irritability, and physical tension.',
      specialists: ['Psychiatrist', 'Clinical Psychologist'],
      keywords: ['anxious', 'anxiety', 'worry', 'panic', 'nervous', 'fear', 'overthinking']
    },
    depression: {
      name: 'Major Depressive Disorder',
      type: 'mental',
      typeLabel: 'Mental Health',
      desc: 'Persistent low mood, loss of interest in activities, changes in sleep and appetite. Often co-occurs with physical symptoms.',
      specialists: ['Psychiatrist', 'Counsellor'],
      keywords: ['depressed', 'depression', 'hopeless', 'sad', 'empty', 'worthless', 'no motivation']
    },
    burnout: {
      name: 'Occupational Burnout / Chronic Stress',
      type: 'mental-physical',
      typeLabel: 'Mental + Physical',
      desc: 'Emotional exhaustion from prolonged stress, often causing fatigue, irritability, and reduced performance.',
      specialists: ['Psychiatrist', 'General Physician'],
      keywords: ['burnout', 'exhausted', 'stressed', 'tired all time', 'can\'t focus', 'overwhelmed']
    },
    // Physical health
    hypertension: {
      name: 'Hypertension (High Blood Pressure)',
      type: 'physical',
      typeLabel: 'Physical Health',
      desc: 'Elevated blood pressure, often symptomless but can cause headaches, chest tightness, and dizziness.',
      specialists: ['General Physician', 'Cardiologist'],
      keywords: ['headache', 'chest tight', 'dizziness', 'high bp', 'blood pressure', 'palpitation']
    },
    tension_headache: {
      name: 'Tension-Type Headache',
      type: 'physical',
      typeLabel: 'Physical Health',
      desc: 'Most common headache type, often triggered by stress, poor posture, or dehydration. Feels like a tight band around the head.',
      specialists: ['General Physician', 'Neurologist'],
      keywords: ['headache', 'head pain', 'head ache', 'head pressure', 'migraine']
    },
    insomnia: {
      name: 'Insomnia / Sleep Disorder',
      type: 'mental-physical',
      typeLabel: 'Mental + Physical',
      desc: 'Difficulty falling or staying asleep, often linked to stress or anxiety. Worsens many other conditions.',
      specialists: ['General Physician', 'Psychiatrist'],
      keywords: ['can\'t sleep', 'insomnia', 'sleep problems', 'wake up at night', 'not sleeping', 'sleepless']
    },
    gerd: {
      name: 'GERD / Acid Reflux',
      type: 'physical',
      typeLabel: 'Physical Health',
      desc: 'Chronic acid reflux causing heartburn, chest discomfort, and nausea. Often worsened by stress.',
      specialists: ['General Physician', 'Gastroenterologist'],
      keywords: ['heartburn', 'acid', 'reflux', 'stomach', 'chest burn', 'nausea after eating']
    },
    somatic: {
      name: 'Somatic Symptom Disorder',
      type: 'mental-physical',
      typeLabel: 'Mental + Physical',
      desc: 'Physical symptoms (pain, fatigue) significantly influenced by psychological factors like stress or anxiety.',
      specialists: ['Psychiatrist', 'General Physician'],
      keywords: ['body pain', 'muscle ache', 'pain everywhere', 'chronic pain', 'fatigue and anxiety']
    },
    panic: {
      name: 'Panic Disorder',
      type: 'mental',
      typeLabel: 'Mental Health',
      desc: 'Recurrent unexpected panic attacks with physical symptoms like racing heart, sweating, and shortness of breath.',
      specialists: ['Psychiatrist', 'Clinical Psychologist'],
      keywords: ['panic attack', 'heart racing', 'can\'t breathe suddenly', 'feeling of doom', 'sudden fear']
    },
    chest_pain: {
      name: 'Cardiac / Musculoskeletal Chest Issue',
      type: 'physical',
      typeLabel: 'Physical Health',
      desc: 'Chest pain or tightness can have cardiac, muscular, or stress-related origins. Needs prompt evaluation.',
      specialists: ['Cardiologist', 'General Physician'],
      keywords: ['chest pain', 'chest tight', 'chest pressure', 'heart pain']
    }
  },

  /**
   * Match symptoms to relevant conditions
   * @returns {Array} - top 3-4 matching conditions
   */
  analyze(symptoms) {
    const lower = symptoms.toLowerCase();
    const scores = {};

    Object.entries(this.conditions).forEach(([key, cond]) => {
      let score = 0;
      cond.keywords.forEach(kw => {
        if (lower.includes(kw)) score += 1;
      });
      if (score > 0) scores[key] = score;
    });

    // Sort by score, take top 4
    const sorted = Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    if (sorted.length === 0) {
      // Fallback — generic conditions
      return [
        { ...this.conditions.tension_headache, probability: 'Moderate' },
        { ...this.conditions.anxiety, probability: 'Moderate' },
        { ...this.conditions.insomnia, probability: 'Low' }
      ];
    }

    const maxScore = sorted[0][1];
    return sorted.map(([key, score]) => ({
      ...this.conditions[key],
      probability: score === maxScore ? 'High' :
                   score >= maxScore * 0.6 ? 'Moderate' : 'Low'
    }));
  },

  /**
   * Get unique specialists from condition list
   */
  getSpecialists(conditions) {
    const all = conditions.flatMap(c => c.specialists);
    return [...new Set(all)].slice(0, 3);
  }
};

// ── UI Functions ───────────────────────────

function openChat() {
  document.getElementById('chatOverlay').classList.add('open');
  chatOpen = true;
  setTimeout(() => document.getElementById('symptomInput')?.focus(), 300);
}

function closeChat() {
  document.getElementById('chatOverlay').classList.remove('open');
  chatOpen = false;
}

function closeChatOnOverlay(e) {
  if (e.target === document.getElementById('chatOverlay')) closeChat();
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function toggleMenu() {
  const links = document.querySelector('.nav-links');
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
}

function addMessage(text, role) {
  const messages = document.getElementById('chatMessages');
  const row = document.createElement('div');
  row.className = `msg-row ${role === 'bot' ? 'bot-row' : 'user-row'}`;
  row.innerHTML = `<div class="msg-bubble ${role === 'bot' ? 'bot-bubble' : 'user-bubble'}">${text}</div>`;
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const messages = document.getElementById('chatMessages');
  const row = document.createElement('div');
  row.className = 'msg-row bot-row';
  row.id = 'typingIndicator';
  row.innerHTML = `
    <div class="typing-bubble">
      <span class="dot"></span><span class="dot"></span><span class="dot"></span>
    </div>
  `;
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function hideTyping() {
  document.getElementById('typingIndicator')?.remove();
}

function showResults() {
  document.getElementById('chatInputArea').style.display = 'none';
  document.getElementById('chatMessages').style.display = 'none';
  document.getElementById('resultsPanel').style.display = 'block';
}

function resetChat() {
  document.getElementById('chatMessages').style.display = 'flex';
  document.getElementById('chatInputArea').style.display = 'block';
  document.getElementById('resultsPanel').style.display = 'none';
  document.getElementById('triageBanner').innerHTML = '';
  document.getElementById('conditionsList').innerHTML = '';
  document.getElementById('doctorsSection').innerHTML = '';
  document.getElementById('symptomInput').value = '';
}

// ── Location ───────────────────────────────
async function getLocation() {
  const btn = document.getElementById('locationBtn');
  btn.textContent = '📍 Getting location...';
  btn.disabled = true;
  try {
    const loc = await DoctorsComponent.requestLocation();
    locationShared = true;
    btn.textContent = '✅ Location shared';
    btn.classList.add('active');
  } catch (err) {
    btn.textContent = '📍 Location unavailable — results still shown';
    btn.disabled = false;
  }
}

// ── Main Analysis Flow ─────────────────────
async function sendSymptoms() {
  const input = document.getElementById('symptomInput');
  const symptoms = input.value.trim();

  if (!symptoms || isAnalyzing) return;

  isAnalyzing = true;
  document.getElementById('sendBtn').disabled = true;

  // Show user message
  addMessage(symptoms, 'user');
  input.value = '';

  // Show typing
  showTyping();

  // Simulate analysis delay for UX
  await new Promise(r => setTimeout(r, 1800));
  hideTyping();

  // Triage assessment
  const triage = TriageEngine.assess(symptoms);

  // Condition matching
  const conditions = SymptomAnalyzer.analyze(symptoms);
  const specialists = SymptomAnalyzer.getSpecialists(conditions);

  // Bot acknowledgment message
  const triageConfig = TriageEngine.getConfig(triage.level);
  addMessage(
    `I've analyzed your symptoms. Here's what I found — <strong>${triageConfig.label}</strong>. See the full results below.`,
    'bot'
  );

  await new Promise(r => setTimeout(r, 600));

  // Switch to results view
  showResults();

  // Render results
  ResultsRenderer.render({ triage, conditions, specialists });

  // Render doctors
  DoctorsComponent.renderDoctors(specialists, DoctorsComponent.userLocation);

  isAnalyzing = false;
}

// ── Keyboard shortcut ─────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && chatOpen) closeChat();
  if (e.key === 'Enter' && !e.shiftKey && chatOpen) {
    const active = document.activeElement;
    if (active.id === 'symptomInput') {
      e.preventDefault();
      sendSymptoms();
    }
  }
});
