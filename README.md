# 🦷 CareSmile — Mobile Dentistry Patient Website

A responsive, modern website for mobile dentistry patients to learn about services and book appointments.

## Features

- 📱 Fully responsive (mobile, tablet, desktop)
- 📋 Online appointment booking form
- 🔥 Firebase backend for storing appointments
- 🎨 Modern gradient design
- ⚡ Fast & lightweight (no framework needed)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Firebase Firestore (serverless) |
| Hosting | GitHub Pages |

## Setup

### 1. Clone & customize
```bash
git clone https://github.com/YOUR_USERNAME/mobile-dentistry-site.git
cd mobile-dentistry-site
```

### 2. Set up Firebase (backend)
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Firestore Database**
4. Go to Project Settings → Add a Web App
5. Copy your config and paste it into `app.js`

### 3. Deploy to GitHub Pages
1. Push this repo to GitHub
2. Go to Settings → Pages → Source: Deploy from branch `main`
3. Your site is live at `https://YOUR_USERNAME.github.io/mobile-dentistry-site`

## Firebase Security Rules

Set these in your Firestore console:

```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /bookings/{bookingId} {
      allow create: if true;   // Anyone can submit a booking
      allow read, update, delete: if false; // Only admins via Firebase Console
    }
  }
}
```

## Customization

- Edit `index.html` for content/text
- Edit `style.css` for colors/styling
- Replace Firebase config in `app.js` with your project

## License

MIT
