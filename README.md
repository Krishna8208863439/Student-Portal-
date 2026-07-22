# 🎓 EduSphere AI – Advanced AI-Powered Student Portal & Campus Management Platform

[![Platform](https://img.shields.io/badge/EduSphere_AI-Enterprise_Campus_OS-6366f1.svg)](#)
[![License](https://img.shields.io/badge/License-MIT-emerald.svg)](#)
[![Stack](https://img.shields.io/badge/Frontend-Vite_%7C_React_%7C_TypeScript_%7C_Tailwind-cyan.svg)](#)
[![Backend](https://img.shields.io/badge/Backend-Node.js_%7C_Express_%7C_WebSockets-amber.svg)](#)

**EduSphere AI** is a production-ready, enterprise-grade AI-powered Student Portal, Learning Management System (LMS), and Campus Management Platform. Designed for universities, colleges, schools, coaching institutes, and online education providers, EduSphere AI integrates academic administration, learning management, AI tutoring, online proctored examinations, fee management, hostel and library operations, placements, and campus communication into a unified interface.

---

## 🌟 Key Features & Capabilities

### 👥 Role-Based Portals (8 Distinct Roles)
1. **Student Portal**: Interactive LMS, GPA/CGPA growth gauge, Attendance tracking, Today's Class Schedule, Fees ledger, AI Tutor & Voice Assistant, and Digital ID Passkey Wallet.
2. **Teacher / Faculty Portal**: Managed Class roster, Course syllabus & materials desk, Live AI Exam Proctoring monitor, and AI Auto-Grading.
3. **Parent Portal**: Real-time child academic timeline, Attendance alerts, Direct Teacher communication channel, and Instant Fee Payment Gateway.
4. **Administrator Control Desk**: Institutional node management, AI model endpoints configuration (Gemini / OpenAI API), user permissions, and security audit logs.
5. **Librarian Desk**: Book catalog search, reservation/issue scanning, and integrated e-Book PDF repository.
6. **Placement Cell**: Corporate recruitment drives, applicant tracking, and AI Resume Reviewer & Keyword Analyzer.
7. **Hostel Warden Hub**: Room allocations, student leave requests desk, maintenance ticketing, and mess management.
8. **Accountant Hub**: Fee structure matrix, tuition & hostel collection ledger, scholarship disbursement tracking, and financial PDF exports.

---

### 🤖 Cutting-Edge AI & Next-Gen Innovations

- **🎙️ AI Voice Tutor**: Real-time voice-guided interactive learning using Web Speech synthesis and recognition. Ask doubts aloud or type text prompts for instant explanations, formulas, and key takeaways.
- **🤖 Multi-Agent Campus Assistant**: Specialized autonomous AI agents for **Admissions**, **Financial & Fee Advisory**, **Career Coaching**, and **Academic Degree Planning**.
- **🛡️ AI Proctored Online Examination**: Real-time monitoring of webcam biometric feeds, gaze tracking, ambient acoustic analysis, and window tab-switching detection.
- **📄 AI Resume Screener**: Evaluates student resumes against job descriptions, returning an overall score, match percentage, and keyword gap analysis.
- **🎴 Passkey Digital Student ID Wallet**: Interactive 3D flip smart ID card featuring dynamic security QR generation, Barcode, NFC campus gate tap simulator, and WebAuthn passkey verification.
- **⛓️ Blockchain Certificate Issuer & Verification**: Cryptographic SHA-256 hash lookup and degree authenticity verification on the Polygon Academic Subnet.
- **🥽 AR/VR Virtual Classroom**: 3D interactive WebGL spatial seating layout and 3D neural network matrix projection.
- **📡 IoT Smart Campus Controls**: Real-time room climate sensors (temperature, humidity, air quality, occupancy) and automated lighting/projector power controls.
- **⚡ Real-time WebSocket Gateway**: Instant group messaging, announcements push, and live IoT sensor telemetry streams.

---

## 🏗️ Project Architecture

```
Student Portal/
├── backend/
│   ├── src/
│   │   ├── data/
│   │   │   └── mockData.js          # Persistent mock database store
│   │   ├── services/
│   │   │   ├── aiService.js         # AI doubt solver, resume screener, exam proctoring & multi-agent logic
│   │   │   └── blockchainService.js # SHA-256 certificate hashing & ledger verification
│   │   ├── websocket/
│   │   │   └── campusSocket.js      # WebSocket gateway server for chat & IoT streams
│   │   └── server.js                # Express API server listening on port 5000
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ai/                  # AIVoiceTutorModal, MultiAgentDrawer
│   │   │   ├── arvr/                # ARVRClassroomModule
│   │   │   ├── attendance/          # AttendanceModule (QR & Face scanner)
│   │   │   ├── blockchain/          # BlockchainModule
│   │   │   ├── chat/                # CampusChatModule
│   │   │   ├── dashboards/          # Student, Teacher, Parent, Admin, Librarian, Placement, Hostel, Accountant
│   │   │   ├── exams/               # OnlineExamModule (AI proctored exam)
│   │   │   ├── idcard/              # DigitalIdWalletModal (3D ID pass)
│   │   │   ├── iot/                 # IotCampusModule
│   │   │   ├── layout/              # Navbar, Sidebar
│   │   │   └── lms/                 # LMSModule & Coding Sandbox
│   │   ├── context/
│   │   │   └── AppContext.tsx       # React Context provider & WebSocket state
│   │   ├── services/
│   │   │   └── api.ts               # Frontend API client service
│   │   ├── types/
│   │   │   └── index.ts             # TypeScript definitions
│   │   ├── App.tsx
│   │   ├── index.css                # Custom glassmorphism & Tailwind design system
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 1. Start the Backend API & WebSocket Server
```bash
cd backend
npm install
npm start
```
* The Express REST API will run on `http://localhost:5000`
* The WebSocket gateway will run on `ws://localhost:5000/ws`

### 2. Start the Frontend Development Server
```bash
cd frontend
npm install
npm run dev
```
* Open your browser and navigate to `http://localhost:5173`

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, Recharts, Lucide React Icons, Web Speech API.
- **Backend**: Node.js, Express.js, WebSockets (`ws`), REST APIs, Crypto SHA-256.
- **AI & ML**: Integrated Gemini / OpenAI API controller with intelligent fallback simulation engines.
- **Deployment**: Docker-ready container configuration, static bundle optimization.

---

## 📜 License
This project is licensed under the **MIT License**.
