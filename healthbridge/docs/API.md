# HealthBridge API Documentation

Base URL: `http://localhost:3000/api`

---

## POST /symptoms/analyze

Analyze a user's symptoms and return triage level + possible conditions.

**Request Body:**
```json
{
  "symptoms": "I've had a headache and anxiety for 3 days",
  "location": { "lat": 30.7333, "lng": 76.7794 }
}
```

**Response:**
```json
{
  "triage": {
    "level": "yellow",
    "reasoning": "Multiple overlapping physical and mental symptoms..."
  },
  "conditions": [
    {
      "name": "Tension-Type Headache",
      "probability": "High",
      "type": "physical",
      "typeLabel": "Physical Health",
      "desc": "Most common headache type, often triggered by stress..."
    },
    {
      "name": "Generalized Anxiety Disorder",
      "probability": "High",
      "type": "mental",
      "typeLabel": "Mental Health",
      "desc": "Persistent worry with physical manifestations..."
    },
    {
      "name": "Insomnia / Sleep Disorder",
      "probability": "Moderate",
      "type": "mental-physical",
      "typeLabel": "Mental + Physical",
      "desc": "Sleep disruption worsening both conditions..."
    },
    {
      "name": "Burnout",
      "probability": "Low",
      "type": "mental-physical",
      "typeLabel": "Mental + Physical",
      "desc": "Chronic stress causing physical and mental fatigue..."
    }
  ],
  "advice": "Book a consultation within 2–3 days...",
  "specialists": ["General Physician", "Psychiatrist"],
  "selfCare": ["Rest adequately", "Practice breathing exercises", "Limit screen time"]
}
```

---

## GET /doctors/nearby

Find nearby doctors based on location and specialty.

**Query Parameters:**

| Param | Type | Required | Description |
|-------|------|----------|-------------|
| lat | float | ✅ | Latitude |
| lng | float | ✅ | Longitude |
| specialty | string | ❌ | Doctor type (default: "doctor") |
| radius | int | ❌ | Search radius in meters (default: 5000) |

**Response:**
```json
{
  "doctors": [
    {
      "name": "Apollo Clinic",
      "address": "MG Road, Sector 5",
      "rating": "4.8",
      "open": true,
      "mapsUrl": "https://maps.google.com/..."
    }
  ],
  "location": { "lat": 30.7333, "lng": 76.7794 },
  "specialty": "Psychiatrist"
}
```

---

## GET /health

Health check endpoint.

**Response:**
```json
{ "status": "ok", "service": "HealthBridge API", "version": "1.0.0" }
```

---

## Triage Levels

| Level | Meaning | Recommended Action |
|-------|---------|-------------------|
| `green` | Mild symptoms | Self-care, monitor |
| `yellow` | Moderate symptoms | Consult doctor in 2–3 days |
| `red` | Severe / emergency | Immediate medical attention |
