// ==========================================
// DOCTORS COMPONENT — src/components/doctors.js
// Handles location + nearby doctor display
// ==========================================

const DoctorsComponent = {
  userLocation: null,
  GOOGLE_MAPS_KEY: 'YOUR_GOOGLE_MAPS_API_KEY', // Replace with actual key

  /**
   * Prompt user for geolocation
   */
  requestLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation not supported'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        pos => {
          this.userLocation = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          };
          resolve(this.userLocation);
        },
        err => reject(err),
        { timeout: 8000 }
      );
    });
  },

  /**
   * Generate a Google Maps search URL for nearby doctors
   */
  buildMapsUrl(specialty, location) {
    if (location) {
      return `https://www.google.com/maps/search/${encodeURIComponent(specialty + ' near me')}/@${location.lat},${location.lng},14z`;
    }
    return `https://www.google.com/maps/search/${encodeURIComponent(specialty + ' doctor')}`;
  },

  /**
   * Show fallback mock doctors when Maps API is not configured
   * In production: replace with actual Google Places API call
   */
  getMockDoctors(specialists, location) {
    const mockData = [
      {
        name: 'Dr. Priya Sharma',
        specialty: specialists[0] || 'General Physician',
        distance: '1.2 km',
        rating: '4.8',
        address: 'Health Square, Sector 12'
      },
      {
        name: 'City Wellness Clinic',
        specialty: specialists[0] || 'General Physician',
        distance: '2.4 km',
        rating: '4.6',
        address: 'Main Market Road'
      },
      {
        name: 'Dr. Arjun Mehta',
        specialty: specialists[1] || specialists[0] || 'Specialist',
        distance: '3.1 km',
        rating: '4.7',
        address: 'Apollo Care Centre'
      }
    ];
    return mockData;
  },

  /**
   * Render doctor cards into #doctorsList
   */
  renderDoctors(specialists, location) {
    const container = document.getElementById('doctorsList');
    if (!container) return;

    if (!location) {
      container.innerHTML = `
        <div class="location-note">
          📍 Share your location above to find doctors near you,
          or <a href="${this.buildMapsUrl(specialists[0] || 'doctor')}"
               target="_blank" style="color:var(--mint)">search on Google Maps →</a>
        </div>
      `;
      return;
    }

    const doctors = this.getMockDoctors(specialists, location);

    container.innerHTML = '';
    doctors.forEach(doc => {
      const mapsUrl = this.buildMapsUrl(doc.specialty, location);
      const card = document.createElement('div');
      card.className = 'doctor-card';
      card.innerHTML = `
        <div class="doctor-info">
          <div class="doctor-name">🏥 ${doc.name}</div>
          <div class="doctor-spec">${doc.specialty}</div>
          <div class="doctor-dist">📍 ${doc.distance} · ⭐ ${doc.rating}</div>
        </div>
        <a href="${mapsUrl}" target="_blank" class="doctor-action">View →</a>
      `;
      container.appendChild(card);
    });

    // "Search more" link
    container.insertAdjacentHTML('beforeend', `
      <a href="${this.buildMapsUrl(specialists[0] || 'doctor', location)}"
         target="_blank" class="btn-reset" style="text-align:center; margin-top:10px">
        🗺️ Find more on Google Maps →
      </a>
    `);
  }
};

window.DoctorsComponent = DoctorsComponent;
