<<<<<<< HEAD
# educhronix-live-class
=======
<div align="center">

# 🎓 Educhronix &mdash; Method Learning Portal

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Mobile%20%7C%20Cross--Platform-brightgreen)](#)
[![Video Engine](https://img.shields.io/badge/Video%20Player-Video.js%20v10%20Web%20Components-blue)](#)
[![Firebase](https://img.shields.io/badge/Auth-Firebase%20%2B%20Firestore-orange)](#)
[![Design](https://img.shields.io/badge/UI%2FUX-60fps%20Hardware%20Accelerated-darkgreen)](#)

<p align="center">
  <b>High-Performance, Enterprise-Grade Cross-Platform Learning Management & Masterclass Streaming Portal</b>
</p>

</div>

---

## 🌟 Overview

**Educhronix** is an ultra-fast, modern LMS web platform engineered for seamless recorded masterclasses, live class streaming, and organized chapter-by-chapter curriculums. Designed from the ground up for butter-smooth (60 FPS) rendering on budget, low-end mobile devices and desktops alike.

---

## 🚀 Key Features

- **⚡ Multi-Page Architecture (MPA)**:
  - Zero memory leaks and instant page transitions.
  - Native browser Back/Forward and Android swipe gesture support.
  - Direct shareable URLs for every lecture, chapter, and subject.
- **🎥 Official Video.js v10 Web Component Player**:
  - Full Adaptive Bitrate Streaming (HLS `.m3u8`, MP4, Iframe Embeds).
  - Multi-Resolution Selector (1080p, 720p, 480p, 360p, 240p, Auto).
  - Gestures, Hotkeys, Picture-in-Picture, Fullscreen, and Speed Controls.
  - Right-side Interactive Playlist and Google Drive Class Slides link.
- **🔐 Firebase Cadet Authentication Portal**:
  - Dual-Tab Interface: **Sign In** and **Create Cadet Account**.
  - 1-Click Social Sign-In with **Google** and **Facebook**.
  - Persistent Session Gatekeeper (First-time visitor check & permanent auto-login).
- **🎨 Premium Dark Theme Aesthetics**:
  - Elegant deep forest & mocha tones (`#0D2218`, `#153326`, `#5E3122`, `#F9D2BA`, `#F7EAE0`).
  - Google Fonts typography (`Hind Siliguri`, `Anek Bangla`, `Sora`).

---

## 📂 Project Architecture

```text
├── index.html          # Main Dashboard & Program Directory (SSC, HSC)
├── batches.html        # Batch Program Selector (e.g. Basic to Pro, FRPB)
├── subjects.html       # Subject Directory (ICT, BGS, Physics, Math, etc.)
├── chapters.html       # Chapter Navigator with Video Lesson counts
├── lectures.html       # Recorded Video Lesson Grid & Resource Badges
├── player.html         # Masterclass Video Player with Chapter Playlist
├── login.html          # Cadet Authentication Portal (Firebase Auth & Social)
├── style.css           # Global Hardware-Accelerated Design System
├── player.css          # Official Video.js Web Components Stylesheet
├── server.js           # Lightweight Zero-Dependency Local Node Server
└── js/
    ├── data.js         # Centralized Course, Batch & Video Curriculum Dataset
    ├── nav-helper.js   # Dynamic MPA Navigation, Breadcrumbs & Auth Guard
    └── firebase-config.js # Live Firebase App, Auth & Firestore Handlers
```

---

## 💻 Quick Start & Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)

### 1. Clone the Repository
```bash
git clone https://github.com/Zaman-Topu/educhronix-live-class.git
cd educhronix-live-class
```

### 2. Start the Local Server
```bash
node server.js
```
Open **[http://localhost:8000](http://localhost:8000)** in your browser.

---

## ☁️ Deployment (Netlify / Vercel / GitHub Pages)

- **Netlify**: Simply drag and drop the project folder or repository onto Netlify.
- **GitHub Pages**: Go to **Settings &rarr; Pages** &rarr; Deploy from **main** branch root.

---

## 👨‍💻 Author & Credits

Developed with ❤️ by **Zaman Topu (Bugmohol)**  
- GitHub: [@Zaman-Topu](https://github.com/Zaman-Topu)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
>>>>>>> 6f93bd7 (feat: complete educhronix LMS portal with MPA architecture, Video.js v10 masterclass player, and Firebase Cadet Auth)
