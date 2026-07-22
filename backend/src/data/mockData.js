/**
 * EduSphere AI - Initial Mock Data Store
 */

const mockUsers = [
  {
    id: "usr_student_1",
    name: "Alex Morgan",
    email: "alex.morgan@edusphere.edu",
    role: "student",
    studentId: "EDU2026-8942",
    department: "Computer Science & Engineering",
    semester: 6,
    rollNo: "CS2023-042",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    gpa: 3.88,
    cgpa: 3.82,
    attendanceRate: 94.5,
    guardianName: "Robert Morgan",
    guardianContact: "+1 (555) 234-5678",
    hostelRoom: "Block A - 304",
    feeStatus: "Paid",
    pendingFeeAmount: 0
  },
  {
    id: "usr_teacher_1",
    name: "Dr. Eleanor Vance",
    email: "eleanor.vance@edusphere.edu",
    role: "teacher",
    department: "Computer Science & Engineering",
    designation: "Professor & HOD",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    coursesHandled: ["CS301", "CS305", "AI402"]
  },
  {
    id: "usr_parent_1",
    name: "Robert Morgan",
    email: "robert.morgan@gmail.com",
    role: "parent",
    childId: "usr_student_1",
    childName: "Alex Morgan",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "usr_admin_1",
    name: "System Director Sarah Jenkins",
    email: "admin@edusphere.edu",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "usr_librarian_1",
    name: "Marcus Vance",
    email: "library@edusphere.edu",
    role: "librarian",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "usr_placement_1",
    name: "Sophia Chen",
    email: "placements@edusphere.edu",
    role: "placement_officer",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "usr_warden_1",
    name: "Captain Thomas Sterling",
    email: "warden@edusphere.edu",
    role: "hostel_warden",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "usr_accountant_1",
    name: "David Miller",
    email: "accounts@edusphere.edu",
    role: "accountant",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80"
  }
];

const mockCourses = [
  {
    id: "CS301",
    title: "Artificial Intelligence & Neural Networks",
    code: "CS301",
    instructor: "Dr. Eleanor Vance",
    department: "Computer Science",
    credits: 4,
    enrolledCount: 142,
    progress: 78,
    schedule: "Mon, Wed 10:00 AM - 11:30 AM",
    room: "Lab 4B / Smart Hub",
    modules: [
      { id: "m1", title: "Module 1: Introduction to Search & Heuristics", completed: true },
      { id: "m2", title: "Module 2: Deep Learning Architecture & Transformers", completed: true },
      { id: "m3", title: "Module 3: Computer Vision & Object Recognition", completed: false },
      { id: "m4", title: "Module 4: Reinforcement Learning & Multi-Agent AI", completed: false }
    ],
    materials: [
      { id: "mat1", title: "Lecture 08 - Transformer Self-Attention.pdf", type: "pdf", url: "#" },
      { id: "mat2", title: "Neural Networks Lab Notebook.ipynb", type: "code", url: "#" },
      { id: "mat3", title: "3D Virtual Neural Net Walkthrough", type: "arvr", url: "#" }
    ]
  },
  {
    id: "CS305",
    title: "Distributed Systems & Cloud Architecture",
    code: "CS305",
    instructor: "Prof. Alan Turing",
    department: "Computer Science",
    credits: 3,
    enrolledCount: 118,
    progress: 65,
    schedule: "Tue, Thu 02:00 PM - 03:30 PM",
    room: "Auditorium 2",
    modules: [
      { id: "m1", title: "Module 1: Consensus Protocols (Raft/Paxos)", completed: true },
      { id: "m2", title: "Module 2: Microservices & WebSockets", completed: true },
      { id: "m3", title: "Module 3: Kubernetes Orchestration & Service Mesh", completed: false }
    ],
    materials: [
      { id: "mat1", title: "Distributed Systems Cheatsheet.pdf", type: "pdf", url: "#" }
    ]
  },
  {
    id: "MATH204",
    title: "Advanced Matrix Algebra & Quantum Computing",
    code: "MATH204",
    instructor: "Dr. Katherine Johnson",
    department: "Mathematics",
    credits: 4,
    enrolledCount: 95,
    progress: 88,
    schedule: "Fri 09:00 AM - 12:00 PM",
    room: "Math Hall 101",
    modules: [
      { id: "m1", title: "Module 1: Eigenvalues & Singular Value Decomposition", completed: true },
      { id: "m2", title: "Module 2: Qubit State Vectors & Gates", completed: true }
    ],
    materials: [
      { id: "mat1", title: "Quantum Matrices Reference Guide.pdf", type: "pdf", url: "#" }
    ]
  }
];

const mockAssignments = [
  {
    id: "asgn_1",
    courseId: "CS301",
    title: "Build a Custom Transformer Self-Attention Layer",
    dueDate: "2026-07-28T23:59:00",
    maxMarks: 100,
    status: "Pending",
    submissionType: "Coding Notebook / Zip",
    description: "Implement a multi-head self-attention module in PyTorch or NumPy without using autograd frameworks for the core attention calculation.",
    submitted: false
  },
  {
    id: "asgn_2",
    courseId: "CS305",
    title: "Raft Consensus Protocol Simulation",
    dueDate: "2026-07-20T23:59:00",
    maxMarks: 50,
    status: "Graded",
    marksObtained: 48,
    feedback: "Exceptional edge-case handling during leader election failure nodes!",
    submitted: true
  }
];

const mockExams = [
  {
    id: "exam_1",
    courseId: "CS301",
    title: "Mid-Term AI & Machine Learning Online Assessment",
    date: "2026-07-25",
    time: "10:00 AM - 11:30 AM",
    durationMinutes: 90,
    totalQuestions: 25,
    proctored: true,
    status: "Upcoming",
    questions: [
      {
        id: "q1",
        type: "mcq",
        question: "What is the primary function of Softmax activation in multi-class neural networks?",
        options: [
          "To normalize output logits into a probability distribution summing to 1",
          "To prevent vanishing gradient problems during backpropagation",
          "To compute binary cross-entropy error bounds",
          "To compress feature vectors into 8-bit integers"
        ],
        correctAnswer: 0
      },
      {
        id: "q2",
        type: "mcq",
        question: "Which mechanism allows Transformers to process sequences in parallel rather than sequentially like RNNs?",
        options: [
          "Recurrent Feedback Loops",
          "Positional Encoding & Multi-Head Self-Attention",
          "Convolutional Max Pooling",
          "Gradient Clipping"
        ],
        correctAnswer: 1
      },
      {
        id: "q3",
        type: "coding",
        question: "Write a JavaScript function `computeDotProduct(vecA, vecB)` returning the scalar dot product of two numerical arrays.",
        template: "function computeDotProduct(vecA, vecB) {\n  // Write your implementation here\n  \n}"
      }
    ]
  }
];

const mockAttendance = {
  overallPercentage: 94.5,
  subjectBreakdown: [
    { subject: "AI & Neural Networks", present: 28, total: 30, percentage: 93.3 },
    { subject: "Distributed Systems", present: 24, total: 24, percentage: 100.0 },
    { subject: "Advanced Matrix Algebra", present: 22, total: 24, percentage: 91.6 },
    { subject: "Ethics in Technology", present: 14, total: 15, percentage: 93.3 }
  ],
  recentLogs: [
    { date: "2026-07-22", subject: "CS301 AI & Neural Networks", status: "Present", method: "QR Scan & Face Biometric", time: "10:02 AM" },
    { date: "2026-07-21", subject: "CS305 Distributed Systems", status: "Present", method: "RFID Smart Badge", time: "02:00 PM" },
    { date: "2026-07-20", subject: "MATH204 Matrix Algebra", status: "Present", method: "Face Biometric", time: "09:05 AM" }
  ]
};

const mockFees = {
  totalFee: 12500,
  paidFee: 12500,
  pendingFee: 0,
  currency: "USD",
  transactions: [
    { id: "tx_99812", date: "2026-06-10", description: "Semester VI Tuition Fee", amount: 10000, status: "Completed", receiptUrl: "#" },
    { id: "tx_99813", date: "2026-06-10", description: "Hostel & Mess Facility Fee", amount: 2000, status: "Completed", receiptUrl: "#" },
    { id: "tx_99814", date: "2026-06-10", description: "Digital Lab & AI Compute Access", amount: 500, status: "Completed", receiptUrl: "#" }
  ]
};

const mockBooks = [
  { id: "b1", title: "Artificial Intelligence: A Modern Approach (4th Ed)", author: "Stuart Russell & Peter Norvig", isbn: "978-0134610993", availableCopies: 5, totalCopies: 8, category: "Computer Science", isDigital: true, pdfUrl: "#" },
  { id: "b2", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", isbn: "978-1491903063", availableCopies: 2, totalCopies: 6, category: "Software Engineering", isDigital: true, pdfUrl: "#" },
  { id: "b3", title: "Deep Learning with Python", author: "François Chollet", isbn: "978-1617294433", availableCopies: 0, totalCopies: 4, category: "AI & ML", isDigital: true, pdfUrl: "#" }
];

const mockPlacements = [
  {
    id: "job_101",
    company: "Google Cloud AI",
    logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100&auto=format&fit=crop&q=80",
    role: "Associate AI Research Engineer",
    package: "$145,000 / year",
    location: "Mountain View, CA / Remote",
    deadline: "2026-08-15",
    eligibility: "CGPA > 3.5, CS/EE Majors",
    applicantsCount: 42,
    status: "Active"
  },
  {
    id: "job_102",
    company: "Microsoft Quantum Labs",
    logo: "https://images.unsplash.com/photo-1642132652859-3ef5a1048fd1?w=100&auto=format&fit=crop&q=80",
    role: "Distributed Systems Intern",
    package: "$9,500 / month",
    location: "Redmond, WA",
    deadline: "2026-08-10",
    eligibility: "CGPA > 3.2",
    applicantsCount: 68,
    status: "Active"
  }
];

const mockHostel = {
  roomNo: "A-304",
  building: "Phoenix Heights Hostel",
  roommates: ["Alex Morgan", "David Zhang"],
  warden: "Captain Thomas Sterling",
  leaveRequests: [
    { id: "lv_1", reason: "AI Conference Presentation in San Francisco", startDate: "2026-08-01", endDate: "2026-08-04", status: "Approved" }
  ],
  maintenanceTickets: [
    { id: "tck_1", issue: "Air Conditioner Temperature Sensor Calibration", date: "2026-07-15", status: "Resolved" }
  ]
};

const mockCertificates = [
  {
    id: "cert_994812",
    title: "Bachelor of Science in Computer Science & AI (Honorary Progress)",
    studentName: "Alex Morgan",
    studentId: "EDU2026-8942",
    issueDate: "2026-07-01",
    blockchainHash: "0x8f3c92a11b0e5d9c7f21e84a930219c43b8112ef1904a25c1109aef823194bcd",
    issuer: "EduSphere Central Academic Council",
    verifiedStatus: true
  }
];

const mockIotSensors = [
  { id: "iot_1", room: "Smart Classroom 4B", temp: 21.5, humidity: 45, occupancy: 34, airQuality: "Excellent", lightsOn: true, projectorOn: true },
  { id: "iot_2", room: "Main Library Reading Hall", temp: 22.0, humidity: 48, occupancy: 89, airQuality: "Good", lightsOn: true, projectorOn: false },
  { id: "iot_3", room: "AI Research Lab 102", temp: 19.8, humidity: 40, occupancy: 12, airQuality: "Optimal", lightsOn: true, projectorOn: true }
];

module.exports = {
  mockUsers,
  mockCourses,
  mockAssignments,
  mockExams,
  mockAttendance,
  mockFees,
  mockBooks,
  mockPlacements,
  mockHostel,
  mockCertificates,
  mockIotSensors
};
