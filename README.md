# AERO Companion — Android app starter

Capacitor + React + TypeScript project for the AERO robot companion.

## Included UI
- AI Chat default landing screen
- Dashboard and device status placeholders
- Live camera stream using the known ESP32-CAM URL
- Remote-driving control UI with safety warning
- 18 personality modes
- 20-game catalogue
- Vision Center and face-profile label UI
- Tune India Radio and Free FM Top 100 India station selection
- Teaching, quizzes, stories and reminders sections
- Network settings and device diagnostics

## Important: hardware integration is not complete
Motor commands, Bluetooth protocol, AI provider, voice/TTS, face enrollment/matching, game engines,
Cloudflare D1 reminders, battery telemetry, firmware updates and diagnostics need the actual AERO
firmware/service protocols. The remote buttons deliberately do not transmit commands yet. The STOP
button is not a verified physical emergency stop. Do not operate the physical robot relying on this UI.

## Requirements
Node.js 20+ and Android Studio with Android SDK.

## Run in browser
```bash
npm install
npm run dev
```

## Create Android project and open Android Studio
```bash
npm install
npx cap add android
npm run android:sync
npm run android:open
```

## GitHub upload
Create an empty GitHub repository, then run in this folder:
```bash
git init
git add .
git commit -m "Initial AERO companion app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## Camera network defaults
- ESP32-S3: `10.215.149.67`
- ESP32-CAM: `10.215.149.85`
- Stream: `http://10.215.149.85:81/stream`
- Capture: `http://10.215.149.85/capture`

Hotspot IP addresses may change. Update them under Settings.
