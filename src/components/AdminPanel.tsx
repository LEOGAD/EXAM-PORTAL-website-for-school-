import React, { useState, useEffect } from 'react';
import { Teacher, Subject, Class } from '../lib/utils';
import { Plus, BookOpen, Users, GraduationCap } from 'lucide-react';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'classes' | 'subjects' | 'teachers'>('classes');
  
  return (
    <div className="space-y-6">
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit">
        <TabButton active={activeTab === 'classes'} onClick={() => setActiveTab('classes')} icon={<GraduationCap size={18} />} label="Classes" />
        <TabButton active={activeTab === 'subjects'} onClick={() => setActiveTab('subjects')} icon={<BookOpen size={18} />} label="Subjects" />
        <TabButton active={activeTab === 'teachers'} onClick={() => setActiveTab('teachers')} icon={<Users size={18} />} label="Teachers" />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        {activeTab === 'classes' && <ClassesManager />}
        {activeTab === 'subjects' && <SubjectsManager />}
        {activeTab === 'teachers' && <TeachersManager />}
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        active ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function ClassesManager() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [name, setName] = useState('');
  const [teacherId, setTeacherId] = useState('');

  const fetchData = () => {
    fetch('/api/classes').then(res => res.json()).then(setClasses);
    fetch('/api/teachers').then(res => res.json()).then(setTeachers);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/classes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, teacher_id: teacherId })
    });
    setName('');
    setTeacherId('');
    fetchData();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex gap-4 items-end bg-gray-50 p-4 rounded-lg">
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1">Class Name</label>
          <input required value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded-md" placeholder="e.g. JSS 1" />
        </div>
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1">Class Teacher</label>
          <select value={teacherId} onChange={e => setTeacherId(e.target.value)} className="w-full p-2 border rounded-md">
            <option value="">Select Teacher</option>
            {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Add Class</button>
      </form>

      <ul className="divide-y divide-gray-100">
        {classes.map(c => (
          <li key={c.id} className="py-3 flex justify-between items-center">
            <span className="font-medium">{c.name}</span>
            <span className="text-sm text-gray-500">Teacher ID: {c.teacher_id || 'None'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SubjectsManager() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');

  const fetchData = () => fetch('/api/subjects').then(res => res.json()).then(setSubjects);
  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/subjects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, code })
    });
    setName('');
    setCode('');
    fetchData();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex gap-4 items-end bg-gray-50 p-4 rounded-lg">
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1">Subject Name</label>
          <input required value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded-md" placeholder="e.g. Mathematics" />
        </div>
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1">Subject Code</label>
          <input required value={code} onChange={e => setCode(e.target.value)} className="w-full p-2 border rounded-md" placeholder="e.g. MTH101" />
        </div>
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Add Subject</button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {subjects.map(s => (
          <div key={s.id} className="p-4 border rounded-lg flex justify-between items-center">
            <span className="font-medium">{s.name}</span>
            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">{s.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeachersManager() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [email, setEmail] = useState('');

  const fetchData = () => fetch('/api/teachers').then(res => res.json()).then(setTeachers);
  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/teachers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, subject_specialty: specialty, email })
    });
    setName('');
    setSpecialty('');
    setEmail('');
    fetchData();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end bg-gray-50 p-4 rounded-lg">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Teacher Name</label>
          <input required value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded-md" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Specialty</label>
          <input required value={specialty} onChange={e => setSpecialty(e.target.value)} className="w-full p-2 border rounded-md" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
          <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 border rounded-md" />
        </div>
        <div className="md:col-span-3 flex justify-end">
          <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Add Teacher</button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {teachers.map(t => (
          <div key={t.id} className="p-4 border rounded-lg">
            <h4 className="font-semibold">{t.name}</h4>
            <p className="text-sm text-gray-500">{t.subject_specialty}</p>
            <p className="text-xs text-gray-400 mt-1">{t.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
