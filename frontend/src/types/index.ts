export type UserRole = 
  | 'student' 
  | 'teacher' 
  | 'parent' 
  | 'admin' 
  | 'librarian' 
  | 'placement_officer' 
  | 'hostel_warden' 
  | 'accountant';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  studentId?: string;
  department?: string;
  semester?: number;
  rollNo?: string;
  gpa?: number;
  cgpa?: number;
  attendanceRate?: number;
  guardianName?: string;
  guardianContact?: string;
  hostelRoom?: string;
  feeStatus?: string;
  pendingFeeAmount?: number;
  childName?: string;
  coursesHandled?: string[];
  designation?: string;
}

export interface ModuleItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface MaterialItem {
  id: string;
  title: string;
  type: 'pdf' | 'code' | 'video' | 'arvr';
  url: string;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  instructor: string;
  department: string;
  credits: number;
  enrolledCount: number;
  progress: number;
  schedule: string;
  room: string;
  modules: ModuleItem[];
  materials: MaterialItem[];
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  dueDate: string;
  maxMarks: number;
  status: string;
  description: string;
  submitted: boolean;
  marksObtained?: number;
  feedback?: string;
}

export interface Question {
  id: string;
  type: 'mcq' | 'coding' | 'essay';
  question: string;
  options?: string[];
  correctAnswer?: number;
  template?: string;
}

export interface Exam {
  id: string;
  courseId: string;
  title: string;
  date: string;
  time: string;
  durationMinutes: number;
  totalQuestions: number;
  proctored: boolean;
  status: string;
  questions: Question[];
}

export interface FeeTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: string;
  receiptUrl: string;
}

export interface FeeData {
  totalFee: number;
  paidFee: number;
  pendingFee: number;
  currency: string;
  transactions: FeeTransaction[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  availableCopies: number;
  totalCopies: number;
  category: string;
  isDigital: boolean;
  pdfUrl: string;
}

export interface PlacementJob {
  id: string;
  company: string;
  logo: string;
  role: string;
  package: string;
  location: string;
  deadline: string;
  eligibility: string;
  applicantsCount: number;
  status: string;
}

export interface Certificate {
  id: string;
  title: string;
  studentName: string;
  studentId: string;
  issueDate: string;
  blockchainHash: string;
  issuer: string;
  verifiedStatus: boolean;
}

export interface IotSensor {
  id: string;
  room: string;
  temp: number;
  humidity: number;
  occupancy: number;
  airQuality: string;
  lightsOn: boolean;
  projectorOn: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  role: UserRole;
  text: string;
  timestamp: string;
}
