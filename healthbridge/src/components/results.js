// ==========================================
// RESULTS COMPONENT — src/components/results.js
// Renders triage banner + condition cards
// ==========================================

const ResultsRenderer = {

  /**
   * Render the full results panel
   * @param {Object} data - { triage, conditions, specialists }
   */
  render(data) {
    const { triage, conditions, advice, specialists } = data;

    // Triage banner
    this.renderTriage(triage);

    // Conditions
    this.renderConditions(conditions);

    // Doctors section title + chips (doctors filled by DoctorsComponent)
    this.renderSpecialistChips(specialists);
  },

  renderTriage(triage) {
    const config = TriageEngine.getConfig(triage.level);
    const banner = document.getElementById('triageBanner');
    banner.className = `triage-banner ${config.color}`;
    banner.innerHTML = `
      <div class="triage-icon">${config.icon}</div>
      <div class="triage-text">
        <div class="triage-label">${config.label}</div>
        <div class="triage-desc">${config.desc}</div>
      </div>
    `;

    // Emergency banner for red
    if (triage.level === 'red') {
      banner.insertAdjacentHTML('afterend', `
        <div class="emergency-banner">
          <h4>⚠️ Emergency — Please Act Now</h4>
          <p>If this is a life-threatening emergency, call emergency services immediately.</p>
          <a href="tel:112" class="emergency-number">📞 Call 112</a>
          &nbsp;
          <a href="tel:1800599019" class="emergency-number" style="background:#7c3aed">
            🧠 iCall: 9152987821
          </a>
        </div>
      `);
    }
  },

  renderConditions(conditions) {
    const container = document.getElementById('conditionsList');
    container.innerHTML = `<div class="conditions-section-title">Possible Conditions (3–4 results)</div>`;

    conditions.forEach((cond, i) => {
      const probClass = cond.probability === 'High' ? 'high' :
                        cond.probability === 'Moderate' ? 'moderate' : 'low';
      const typeIcon = cond.type.includes('mental') && cond.type.includes('physical') ? '🧠💪' :
                       cond.type.includes('mental') ? '🧠' : '💪';
      const card = document.createElement('div');
      card.className = 'condition-card';
      card.style.animationDelay = `${i * 0.1}s`;
      card.innerHTML = `
        <div class="condition-header">
          <span class="condition-name">${cond.name}</span>
          <span class="probability-badge ${probClass}">${cond.probability}</span>
        </div>
        <div class="condition-type">${typeIcon} ${cond.typeLabel}</div>
        <div class="condition-desc">${cond.desc}</div>
      `;
      container.appendChild(card);
    });
  },

  renderSpecialistChips(specialists) {
    const doctorsSection = document.getElementById('doctorsSection');
    doctorsSection.innerHTML = `
      <div class="doctors-title">Recommended Specialists</div>
      <div class="specialist-chips">
        ${specialists.map(s => `<span class="specialist-chip">🩺 ${s}</span>`).join('')}
      </div>
      <div class="doctors-title">Nearby Doctors</div>
      <div id="doctorsList"></div>
    `;
  }
};

window.ResultsRenderer = ResultsRenderer;
