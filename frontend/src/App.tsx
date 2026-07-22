import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { TeacherDashboard } from './components/dashboards/TeacherDashboard';
import { ParentDashboard } from './components/dashboards/ParentDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { LibrarianDashboard } from './components/dashboards/LibrarianDashboard';
import { PlacementDashboard } from './components/dashboards/PlacementDashboard';
import { HostelDashboard } from './components/dashboards/HostelDashboard';
import { AccountantDashboard } from './components/dashboards/AccountantDashboard';
import { LMSModule } from './components/lms/LMSModule';
import { AttendanceModule } from './components/attendance/AttendanceModule';
import { OnlineExamModule } from './components/exams/OnlineExamModule';
import { BlockchainModule } from './components/blockchain/BlockchainModule';
import { ARVRClassroomModule } from './components/arvr/ARVRClassroomModule';
import { IotCampusModule } from './components/iot/IotCampusModule';
import { CampusChatModule } from './components/chat/CampusChatModule';
import { DigitalIdWalletModal } from './components/idcard/DigitalIdWalletModal';
import { AIVoiceTutorModal } from './components/ai/AIVoiceTutorModal';
import { MultiAgentDrawer } from './components/ai/MultiAgentDrawer';

const MainContent: React.FC = () => {
  const { activeTab, currentRole } = useApp();

  const renderDashboard = () => {
    switch (currentRole) {
      case 'student': return <StudentDashboard />;
      case 'teacher': return <TeacherDashboard />;
      case 'parent': return <ParentDashboard />;
      case 'admin': return <AdminDashboard />;
      case 'librarian': return <LibrarianDashboard />;
      case 'placement_officer': return <PlacementDashboard />;
      case 'hostel_warden': return <HostelDashboard />;
      case 'accountant': return <AccountantDashboard />;
      default: return <StudentDashboard />;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard': return renderDashboard();
      case 'lms': return <LMSModule />;
      case 'attendance': return <AttendanceModule />;
      case 'exams': return <OnlineExamModule />;
      case 'blockchain': return <BlockchainModule />;
      case 'fees': return <AccountantDashboard />;
      case 'library': return <LibrarianDashboard />;
      case 'placement': return <PlacementDashboard />;
      case 'hostel': return <HostelDashboard />;
      case 'arvr': return <ARVRClassroomModule />;
      case 'iot': return <IotCampusModule />;
      case 'chat': return <CampusChatModule />;
      default: return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full overflow-x-hidden">
          {renderTabContent()}
        </main>
      </div>

      {/* Global AI & ID Modals */}
      <DigitalIdWalletModal />
      <AIVoiceTutorModal />
      <MultiAgentDrawer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
