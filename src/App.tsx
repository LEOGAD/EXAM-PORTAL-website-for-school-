import React, { useState } from 'react';
import { LayoutDashboard, Users, GraduationCap, Settings, School } from 'lucide-react';
import GradingPortal from './components/GradingPortal';
import StudentManager from './components/StudentManager';
import AdminPanel from './components/AdminPanel';

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'grading' | 'students' | 'admin'>('dashboard');

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 fixed h-full hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <School className="text-white h-6 w-6" />
          </div>
          <span className="font-bold text-xl tracking-tight">EduPortal</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <NavButton 
            active={activeView === 'dashboard'} 
            onClick={() => setActiveView('dashboard')} 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
          />
          <NavButton 
            active={activeView === 'grading'} 
            onClick={() => setActiveView('grading')} 
            icon={<GraduationCap size={20} />} 
            label="Grading Portal" 
          />
          <NavButton 
            active={activeView === 'students'} 
            onClick={() => setActiveView('students')} 
            icon={<Users size={20} />} 
            label="Students" 
          />
          <div className="pt-4 mt-4 border-t border-gray-100">
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Administration</p>
            <NavButton 
              active={activeView === 'admin'} 
              onClick={() => setActiveView('admin')} 
              icon={<Settings size={20} />} 
              label="Settings" 
            />
          </div>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
              AD
            </div>
            <div className="text-sm">
              <p className="font-medium">Admin User</p>
              <p className="text-gray-500 text-xs">School Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b border-gray-200 z-10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <School className="text-indigo-600 h-6 w-6" />
          <span className="font-bold text-lg">EduPortal</span>
        </div>
        {/* Simple mobile nav toggle would go here */}
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            {activeView === 'dashboard' && 'Dashboard Overview'}
            {activeView === 'grading' && 'Academic Grading'}
            {activeView === 'students' && 'Student Management'}
            {activeView === 'admin' && 'System Administration'}
          </h1>
          <p className="text-gray-500 mt-1">
            {activeView === 'dashboard' && 'Welcome back to your school management portal.'}
            {activeView === 'grading' && 'Manage continuous assessment and examination scores.'}
            {activeView === 'students' && 'View and manage student records and enrollment.'}
            {activeView === 'admin' && 'Configure classes, subjects, and staff members.'}
          </p>
        </header>

        {activeView === 'dashboard' && <DashboardView setActiveView={setActiveView} />}
        {activeView === 'grading' && <GradingPortal />}
        {activeView === 'students' && <StudentManager />}
        {activeView === 'admin' && <AdminPanel />}
      </main>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
        active 
          ? 'bg-indigo-50 text-indigo-700' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function DashboardView({ setActiveView }: { setActiveView: (view: any) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-700">Quick Actions</h3>
        </div>
        <div className="space-y-3">
          <button onClick={() => setActiveView('students')} className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 hover:bg-gray-100 text-sm font-medium text-gray-700 transition-colors">
            + Register New Student
          </button>
          <button onClick={() => setActiveView('grading')} className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 hover:bg-gray-100 text-sm font-medium text-gray-700 transition-colors">
            Input Grades
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-xl shadow-md text-white md:col-span-2">
        <h3 className="text-xl font-bold mb-2">Academic Session 2025/2026</h3>
        <p className="text-indigo-100 mb-6">Current Term: Second Term</p>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
            <p className="text-xs text-indigo-200 uppercase font-semibold">Total Students</p>
            <p className="text-2xl font-bold mt-1">1,240</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
            <p className="text-xs text-indigo-200 uppercase font-semibold">Staff Members</p>
            <p className="text-2xl font-bold mt-1">84</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
            <p className="text-xs text-indigo-200 uppercase font-semibold">Classes</p>
            <p className="text-2xl font-bold mt-1">42</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
