# **App Name**: CA TubeFlex

## Core Features:

- URL Input and Parsing: Input field for YouTube URLs, with robust parsing logic to extract video IDs.
- Embedded Video Playback: Embedded YouTube video player using the iframe Player API, configured for autoplay and hiding related videos at the end.
- Orientation-Aware Fullscreen: Automatic fullscreen toggle in the video player based on device orientation changes using orientation APIs.
- Persistent State with Local Storage: Persistent storage of the last viewed YouTube URL using the browser's localStorage.
- User Feedback and Error Handling: Clear error messages when the URL fails to parse. Uses the browser's console for detailed debug information, to prevent user confusion.
- Android .APK creation: Convert the website into an installable Android Package (APK)

## Style Guidelines:

- Primary color: Strong purple (#9C27B0) to highlight the innovative approach.
- Background color: Very light purple (#F3E5F5) to provide a clean, modern backdrop.
- Accent color: Light pink (#E91E63) to emphasize the brand and guide interactions.
- Body and headline font: 'Inter' sans-serif font for its modern, neutral, objective styling.
- Minimalist icons from 'lucide-react' for clear user guidance.
- Clean, single-page layout to reduce distractions.
- Subtle transitions on orientation change to indicate auto-fullscreen.