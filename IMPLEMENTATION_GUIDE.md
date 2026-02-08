# FitFlow OS - Implementation Guide

## 1. Project Structure

```
/
├── public/
│   ├── index.html          # Entry point with Tailwind CDN
│   └── manifest.json       # PWA Manifest (Required for installability)
├── src/
│   ├── components/         # Reusable React components
│   │   ├── ui/             # Generic UI (Button, Card)
│   │   ├── Dashboard.tsx
│   │   ├── WorkoutSession.tsx
│   │   ├── AppLauncher.tsx
│   │   ├── HabitTracker.tsx
│   │   └── Journal.tsx
│   ├── services/           # Backend/API logic
│   │   ├── gemini.ts       # AI Integration
│   │   └── storage.ts      # Data persistence (LocalStorage/Firebase)
│   ├── types.ts            # TypeScript interfaces
│   ├── constants.ts        # Config & Data
│   ├── App.tsx             # Main Layout & State
│   └── index.tsx           # Render Root
├── package.json
└── tsconfig.json
```

## 2. Database Schema (Firestore NoSQL)

For the full backend implementation using Firebase:

**Collection: `users`**
```json
{
  "uid": "string",
  "displayName": "string",
  "stats": {
    "xp": "number",
    "level": "number",
    "streak": "number",
    "lastVisitDate": "timestamp"
  },
  "preferences": {
    "gymTime": "string (HH:mm)",
    "notificationsEnabled": "boolean"
  }
}
```

**Collection: `habits` (Sub-collection of user)**
```json
{
  "id": "string",
  "label": "string",
  "icon": "string",
  "frequency": "daily | weekly"
}
```

**Collection: `logs` (Sub-collection of user)**
```json
{
  "id": "string",
  "date": "timestamp",
  "type": "workout | journal",
  "duration": "number (seconds, optional)",
  "text": "string (optional)",
  "mood": "string (optional)",
  "xpGained": "number"
}
```

## 3. Deep Link Implementation

Deep links rely on URL schemes registered by the target apps on the device.

**Example Usage in Code:**
```typescript
const launchApp = (url: string) => {
  // Attempt to open the custom scheme
  window.location.href = url;
  
  // Fallback to App Store or Website if not installed (requires more complex logic with timeouts)
  setTimeout(() => {
     window.location.href = 'https://website-fallback.com';
  }, 1000);
}
```

**Schemes:**
- Cult.fit: `cultfit://`
- Spotify: `spotify://`
- Notion: `notion://`
- Instagram Story: `instagram://story-camera`

## 4. Push Notification Setup (Firebase Cloud Messaging)

1.  **Firebase Console**: Create project > Project Settings > Cloud Messaging.
2.  **Web Config**: Generate Key Pair.
3.  **Service Worker**: Create `firebase-messaging-sw.js` in `public/`.
    ```javascript
    importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
    importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');
    firebase.initializeApp({ ...firebaseConfig });
    const messaging = firebase.messaging();
    ```
4.  **Client Request**:
    ```typescript
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, { vapidKey: 'YOUR_KEY' });
      // Send token to backend
    }
    ```

## 5. WhatsApp API Setup (Twilio)

1.  **Twilio Console**: Create account > Get Phone Number.
2.  **Sandbox**: Join WhatsApp sandbox to test.
3.  **Backend (Node.js/Firebase Functions)**:
    ```javascript
    const client = require('twilio')(accountSid, authToken);
    
    exports.sendMotivation = functions.pubsub.schedule('every day 08:00').onRun((context) => {
       // Loop through users and send message
       client.messages.create({
         from: 'whatsapp:+14155238886',
         to: 'whatsapp:+USER_PHONE',
         body: 'Time to crush it! 🏋️‍♂️'
       });
    });
    ```

## 6. Deployment Steps

1.  **Build**: Run `npm run build` (vite build).
2.  **Hosting**:
    *   **Vercel/Netlify**: Connect Git repo and deploy.
    *   **Firebase Hosting**: `firebase init hosting` -> `firebase deploy`.
3.  **PWA**: Ensure `manifest.json` is valid and `service-worker` is registered for offline capability.
