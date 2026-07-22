import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, UserRole, ChatMessage } from '../types';

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'alert' | 'success';
}

interface AppContextType {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: User;
  isIdCardOpen: boolean;
  setIsIdCardOpen: (open: boolean) => void;
  isVoiceTutorOpen: boolean;
  setIsVoiceTutorOpen: (open: boolean) => void;
  isMultiAgentOpen: boolean;
  setIsMultiAgentOpen: (open: boolean) => void;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  wsConnected: boolean;
}

const defaultUser: User = {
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
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [currentUser, setCurrentUser] = useState<User>(defaultUser);
  const [isIdCardOpen, setIsIdCardOpen] = useState<boolean>(false);
  const [isVoiceTutorOpen, setIsVoiceTutorOpen] = useState<boolean>(false);
  const [isMultiAgentOpen, setIsMultiAgentOpen] = useState<boolean>(false);
  const [wsConnected, setWsConnected] = useState<boolean>(false);
  const [wsSocket, setWsSocket] = useState<WebSocket | null>(null);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'n1',
      title: 'AI Proctoring Scheduled',
      message: 'CS301 Mid-term assessment AI proctoring protocol is now enabled for July 25.',
      timestamp: '10 mins ago',
      read: false,
      type: 'info'
    },
    {
      id: 'n2',
      title: 'Blockchain Degree Issued',
      message: 'Cryptographic transcript batch hash #0x8f3c... stored on ledger.',
      timestamp: '1 hour ago',
      read: false,
      type: 'success'
    },
    {
      id: 'n3',
      title: 'Placement Interview Slot',
      message: 'Google Cloud AI interview round scheduled for tomorrow 3:00 PM.',
      timestamp: '3 hours ago',
      read: false,
      type: 'info'
    }
  ]);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 'm1', sender: 'Dr. Eleanor Vance', role: 'teacher', text: 'Welcome to CS301 Neural Networks! Please check the transformer assignment specifications in LMS.', timestamp: '09:30 AM' },
    { id: 'm2', sender: 'Placement Cell', role: 'placement_officer', text: 'Google Cloud AI Associate AI Engineer drive registrations close this Friday.', timestamp: '10:15 AM' }
  ]);

  useEffect(() => {
    try {
      const socket = new WebSocket('ws://localhost:5000/ws');
      
      socket.onopen = () => {
        setWsConnected(true);
      };

      socket.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'NEW_CHAT_MESSAGE') {
            setChatMessages((prev) => [...prev, msg.data]);
          }
        } catch (e) {
          console.error('WS Parse Error', e);
        }
      };

      socket.onclose = () => {
        setWsConnected(false);
      };

      setWsSocket(socket);

      return () => {
        socket.close();
      };
    } catch (e) {
      console.warn('WebSocket connection not available');
    }
  }, []);

  const setRole = (role: UserRole) => {
    setCurrentRole(role);
    setCurrentUser((prev) => ({
      ...prev,
      role,
      name: role === 'student' ? 'Alex Morgan' :
            role === 'teacher' ? 'Dr. Eleanor Vance' :
            role === 'parent' ? 'Robert Morgan' :
            role === 'admin' ? 'System Director Sarah' :
            role === 'librarian' ? 'Marcus Vance' :
            role === 'placement_officer' ? 'Sophia Chen' :
            role === 'hostel_warden' ? 'Capt. Thomas Sterling' : 'David Miller'
    }));
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const sendChatMessage = (text: string) => {
    const newMsg: ChatMessage = {
      id: 'msg_' + Date.now(),
      sender: currentUser.name,
      role: currentRole,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (wsSocket && wsSocket.readyState === WebSocket.OPEN) {
      wsSocket.send(JSON.stringify({
        type: 'CHAT_MESSAGE',
        data: newMsg
      }));
    } else {
      setChatMessages((prev) => [...prev, newMsg]);
    }
  };

  return (
    <AppContext.Provider value={{
      currentRole,
      setRole,
      activeTab,
      setActiveTab,
      currentUser,
      isIdCardOpen,
      setIsIdCardOpen,
      isVoiceTutorOpen,
      setIsVoiceTutorOpen,
      isMultiAgentOpen,
      setIsMultiAgentOpen,
      notifications,
      markNotificationRead,
      chatMessages,
      sendChatMessage,
      wsConnected
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
