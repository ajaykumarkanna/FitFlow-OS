export const INITIAL_XP = 0;
export const XP_PER_LEVEL = 100;

export const DEFAULT_HABITS = [
  { id: 'h1', label: 'Gym Visit', completed: false, icon: '🏋️' },
  { id: 'h2', label: 'Drink 3L Water', completed: false, icon: '💧' },
  { id: 'h3', label: 'Eat Clean', completed: false, icon: '🥦' },
  { id: 'h4', label: 'Read 10 Pages', completed: false, icon: '📖' },
  { id: 'h5', label: 'Sleep 8 Hours', completed: false, icon: '😴' },
];

export const LEVEL_TITLES = [
  'Novice', 'Beginner', 'Rookie', 'Amateur', 'Semi-Pro', 
  'Pro', 'Elite', 'Master', 'Grandmaster', 'Legend', 'Titan', 'Godlike'
];

// In a real PWA, these would be specific URL schemes (e.g., 'hevy://')
// For web demo purposes, we point to web versions or use placeholders.
export const DEEP_LINKS = [
  { 
    id: 'hevy', 
    name: 'Hevy', 
    url: 'https://www.hevy.com/login', // Fallback for demo
    scheme: 'hevy://',
    color: 'bg-blue-600'
  },
  { 
    id: 'spotify', 
    name: 'Music', 
    url: 'https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP', 
    scheme: 'spotify://',
    color: 'bg-green-500' 
  },
  { 
    id: 'notion', 
    name: 'Notion', 
    url: 'https://www.notion.so', 
    scheme: 'notion://',
    color: 'bg-gray-100 text-black' 
  },
  { 
    id: 'chatgpt', 
    name: 'Coach AI', 
    url: 'https://chatgpt.com/?q=Give%20me%20a%20motivational%20pre-workout%20speech', 
    scheme: 'https://chatgpt.com',
    color: 'bg-teal-600' 
  },
  { 
    id: 'instagram', 
    name: 'Story', 
    url: 'https://instagram.com', 
    scheme: 'instagram://story-camera',
    color: 'bg-gradient-to-tr from-yellow-400 to-purple-600' 
  },
];
