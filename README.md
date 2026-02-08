# Resume Builder

A mobile application with LaTeX resume editing capabilities, built with Expo and React Native.

## Project Structure

```
Resume Builder/
├── frontend/          # Expo React Native mobile app
│   ├── app/          # Expo Router pages
│   ├── components/   # Reusable components
│   ├── android/      # Android native code
│   ├── ios/          # iOS native code
│   └── ...
├── backend/          # FastAPI backend (to be implemented)
│   └── README.md
└── README.md
```

## Frontend (Mobile App)

**Tech Stack:**
- Expo & React Native
- Expo Router (file-based routing)
- NativeWind (Tailwind CSS for React Native)
- TypeScript
- React Native WebView
- LaTeX rendering with MathView

**Features:**
- LaTeX resume editor with live preview
- Edit/Preview toggle mode
- Application tracking
- Export to PDF (planned)

**Getting Started:**
```bash
cd frontend
npm install
npx expo start
```

## Backend

To be implemented. Will provide LaTeX to PDF conversion using Tectonic.

## Development

Make sure you're in the correct directory:
- Mobile app development: `cd frontend`
- Backend API development: `cd backend`
