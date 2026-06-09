// ==========================================
// MAPS SERVICE — api/services/mapsService.js
// Google Places API integration
// ==========================================

const https = require('https');

const MAPS_KEY = process.env.GOOGLE_MAPS_API_KEY;

/**
 * Find nearby doctors using Google Places API
 * @param {Object} location - { lat, lng }
 * @param {string} specialty - type of doctor to search
 * @param {number} radius - search radius in meters
 */
async function findNearbyDoctors(location, specialty, radius = 5000) {
  if (!MAPS_KEY || MAPS_KEY === 'YOUR_GOOGLE_MAPS_API_KEY') {
    console.warn('Google Maps API key not configured — returning mock data');
    return getMockDoctors(specialty, location);
  }

  const query = encodeURIComponent(`${specialty} clinic hospital`);
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?` +
    `location=${location.lat},${location.lng}` +
    `&radius=${radius}` +
    `&type=doctor|hospital` +
    `&keyword=${query}` +
    `&key=${MAPS_KEY}`;

  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.status === 'OK') {
            const doctors = parsed.results.slice(0, 5).map(place => ({
              name: place.name,
              address: place.vicinity,
              rating: place.rating ? place.rating.toString() : 'N/A',
              open: place.opening_hours?.open_now,
              placeId: place.place_id,
              mapsUrl: `https://www.google.com/maps/place/?q=place_id:${place.place_id}`
            }));
            resolve(doctors);
          } else {
            console.warn('Maps API status:', parsed.status);
            resolve(getMockDoctors(specialty, location));
          }
        } catch (err) {
          reject(err);
        }
      });
    }).on('error', err => {
      console.error('Maps API request error:', err);
      resolve(getMockDoctors(specialty, location));
    });
  });
}

/**
 * Mock doctor data for development / when API key is missing
 */
function getMockDoctors(specialty, location) {
  return [
    {
      name: `City ${specialty} Clinic`,
      address: 'Sector 12, Main Road',
      rating: '4.7',
      open: true,
      mapsUrl: `https://www.google.com/maps/search/${encodeURIComponent(specialty + ' near me')}/@${location?.lat || 0},${location?.lng || 0},14z`
    },
    {
      name: `Apollo Health Centre`,
      address: 'MG Road, Near Central Mall',
      rating: '4.8',
      open: true,
      mapsUrl: `https://www.google.com/maps/search/${encodeURIComponent(specialty + ' near me')}`
    },
    {
      name: `Fortis ${specialty} Department`,
      address: 'Hospital Road, Sector 5',
      rating: '4.6',
      open: false,
      mapsUrl: `https://www.google.com/maps/search/${encodeURIComponent('hospital near me')}`
    }
  ];
}

module.exports = { findNearbyDoctors };
