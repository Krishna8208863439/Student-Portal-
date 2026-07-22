/**
 * EduSphere AI - Main Express API & WebSocket Server
 */

const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");
const { mockUsers, mockCourses, mockAssignments, mockExams, mockAttendance, mockFees, mockBooks, mockPlacements, mockHostel, mockCertificates, mockIotSensors } = require("./data/mockData");
const aiService = require("./services/aiService");
const blockchainService = require("./services/blockchainService");
const { setupWebSocketServer } = require("./websocket/campusSocket");

dotenv.config();

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// Setup Middlewares
app.use(cors());
app.use(express.json({ limit: "25mb" }));

// Initialize WebSocket Gateway
setupWebSocketServer(server);

// --- REST API ENDPOINTS ---

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ONLINE",
    platform: "EduSphere AI Enterprise Platform",
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

// Authentication & Users
app.get("/api/users", (req, res) => {
  res.json(mockUsers);
});

app.post("/api/auth/login", (req, res) => {
  const { email, role } = req.body;
  const user = mockUsers.find(u => u.email.toLowerCase() === (email || "").toLowerCase() || u.role === role) || mockUsers[0];
  
  res.json({
    token: "jwt_edusphere_token_" + Date.now(),
    user
  });
});

// Courses & LMS
app.get("/api/courses", (req, res) => {
  res.json(mockCourses);
});

app.get("/api/courses/:id", (req, res) => {
  const course = mockCourses.find(c => c.id === req.params.id) || mockCourses[0];
  res.json(course);
});

// Assignments
app.get("/api/assignments", (req, res) => {
  res.json(mockAssignments);
});

app.post("/api/assignments/submit", (req, res) => {
  const { assignmentId, submissionContent } = req.body;
  res.json({
    success: true,
    message: "Assignment submitted successfully!",
    aiFeedback: "AI Pre-grade evaluation: 96/100. Structure is excellent.",
    timestamp: new Date().toISOString()
  });
});

// Online Examination
app.get("/api/exams", (req, res) => {
  res.json(mockExams);
});

app.post("/api/exams/proctor-eval", async (req, res) => {
  const evalResult = await aiService.evaluateExamProctoring(req.body);
  res.json(evalResult);
});

app.post("/api/exams/submit", (req, res) => {
  const { examId, answers } = req.body;
  res.json({
    success: true,
    score: 92,
    totalMarks: 100,
    status: "PASSED",
    aiFeedback: "Strong performance on neural networks and parallel processing topics."
  });
});

// Attendance System
app.get("/api/attendance", (req, res) => {
  res.json(mockAttendance);
});

app.post("/api/attendance/mark-scan", (req, res) => {
  const { studentId, scanType } = req.body;
  res.json({
    success: true,
    status: "Present",
    timestamp: new Date().toLocaleTimeString(),
    scanType: scanType || "Face Recognition Biometric"
  });
});

// Fee Management & Payment Gateway
app.get("/api/fees", (req, res) => {
  res.json(mockFees);
});

app.post("/api/fees/pay", (req, res) => {
  const { amount, paymentMethod } = req.body;
  const transaction = {
    id: "tx_" + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toISOString().split("T")[0],
    description: "Tuition & Institutional Fee Installment",
    amount: amount || 2500,
    status: "Completed",
    receiptUrl: "#"
  };
  mockFees.transactions.unshift(transaction);
  mockFees.pendingFee = Math.max(0, mockFees.pendingFee - (amount || 2500));
  mockFees.paidFee += amount || 2500;

  res.json({
    success: true,
    message: `Payment of $${amount} via ${paymentMethod} verified successfully!`,
    transaction
  });
});

// Library Management
app.get("/api/library/books", (req, res) => {
  res.json(mockBooks);
});

// Placements
app.get("/api/placements", (req, res) => {
  res.json(mockPlacements);
});

app.post("/api/placements/resume-review", async (req, res) => {
  const result = await aiService.analyzeResume(req.body);
  res.json(result);
});

// Hostel Management
app.get("/api/hostel", (req, res) => {
  res.json(mockHostel);
});

// Blockchain Digital Certificates
app.get("/api/certificates", (req, res) => {
  res.json(mockCertificates);
});

app.post("/api/certificates/verify", (req, res) => {
  const { blockchainHash } = req.body;
  const cert = mockCertificates.find(c => c.blockchainHash.toLowerCase() === (blockchainHash || "").toLowerCase());
  const result = blockchainService.verifyCertificate(blockchainHash || (cert ? cert.blockchainHash : "0x1234"), cert ? cert.blockchainHash : "0x1234");
  res.json({ ...result, certificateDetails: cert || mockCertificates[0] });
});

// IoT Smart Campus Sensors
app.get("/api/iot/sensors", (req, res) => {
  res.json(mockIotSensors);
});

// AI Assistant & Multi-Agent Routes
app.post("/api/ai/ask-doubt", async (req, res) => {
  const reply = await aiService.processDoubt(req.body);
  res.json(reply);
});

app.post("/api/ai/flashcards", async (req, res) => {
  const cards = await aiService.generateFlashcards(req.body);
  res.json(cards);
});

app.post("/api/ai/multi-agent", async (req, res) => {
  const result = await aiService.multiAgentAssistant(req.body);
  res.json(result);
});

// Start Node Express & WebSocket Server
server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🎓 EduSphere AI Server running on http://localhost:${PORT}`);
  console.log(`⚡ WebSocket Server active on ws://localhost:${PORT}/ws`);
  console.log(`=======================================================`);
});
