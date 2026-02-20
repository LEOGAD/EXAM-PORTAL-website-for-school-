import React, { useState, useEffect } from 'react';
import { cn, Grade, Student, Subject, Class } from '../lib/utils';
import { Save, AlertCircle } from 'lucide-react';

export default function GradingPortal() {
  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState<number | null>(null); // ID of student being saved

  useEffect(() => {
    fetch('/api/classes').then(res => res.json()).then(setClasses);
    fetch('/api/subjects').then(res => res.json()).then(setSubjects);
  }, []);

  useEffect(() => {
    if (selectedClass && selectedSubject) {
      setLoading(true);
      fetch(`/api/grades?class_id=${selectedClass}&subject_id=${selectedSubject}`)
        .then(res => res.json())
        .then(data => {
          setGrades(data);
          setLoading(false);
        });
    } else {
      setGrades([]);
    }
  }, [selectedClass, selectedSubject]);

  const calculateTotal = (g: Grade) => (g.ca1 || 0) + (g.ca2 || 0) + (g.exam || 0);
  
  const calculateGrade = (total: number) => {
    if (total >= 70) return 'A';
    if (total >= 60) return 'B';
    if (total >= 50) return 'C';
    if (total >= 45) return 'D';
    if (total >= 40) return 'E';
    return 'F';
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-green-600 font-bold';
      case 'B': return 'text-blue-600 font-bold';
      case 'C': return 'text-yellow-600 font-bold';
      case 'D': return 'text-orange-600 font-bold';
      case 'E': return 'text-red-500 font-bold';
      case 'F': return 'text-red-700 font-bold';
      default: return '';
    }
  };

  const handleScoreChange = (index: number, field: 'ca1' | 'ca2' | 'exam', value: string) => {
    const numValue = parseInt(value) || 0;
    const max = field === 'exam' ? 60 : 20;
    
    if (numValue > max) return; // Prevent invalid input
    if (numValue < 0) return;

    const newGrades = [...grades];
    newGrades[index] = { ...newGrades[index], [field]: numValue };
    setGrades(newGrades);
  };

  const saveGrade = async (grade: Grade) => {
    setSaving(grade.student_id);
    try {
      const res = await fetch('/api/grades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id: grade.student_id,
          subject_id: selectedSubject,
          ca1: grade.ca1,
          ca2: grade.ca2,
          exam: grade.exam
        })
      });
      if (!res.ok) throw new Error('Failed to save');
      // Optional: Show success toast
    } catch (err) {
      console.error(err);
      alert('Failed to save grade');
    } finally {
      setSaving(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-end bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="w-full sm:w-1/3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Class</label>
          <select 
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="">-- Choose Class --</option>
            {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="w-full sm:w-1/3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Subject</label>
          <select 
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            <option value="">-- Choose Subject --</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
          </select>
        </div>
      </div>

      {!selectedClass || !selectedSubject ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <AlertCircle className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-semibold text-gray-900">No Selection</h3>
          <p className="mt-1 text-sm text-gray-500">Select a class and subject to view and edit grades.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-900">Student Name</th>
                  <th className="px-6 py-4 font-semibold text-gray-900 w-24">CA 1 (20)</th>
                  <th className="px-6 py-4 font-semibold text-gray-900 w-24">CA 2 (20)</th>
                  <th className="px-6 py-4 font-semibold text-gray-900 w-24">Exam (60)</th>
                  <th className="px-6 py-4 font-semibold text-gray-900 w-20">Total</th>
                  <th className="px-6 py-4 font-semibold text-gray-900 w-20">Grade</th>
                  <th className="px-6 py-4 font-semibold text-gray-900 w-24">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {grades.map((grade, index) => {
                  const total = calculateTotal(grade);
                  const letterGrade = calculateGrade(total);
                  return (
                    <tr key={grade.student_id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">{grade.student_name}</td>
                      <td className="px-6 py-4">
                        <input 
                          type="number" 
                          min="0" max="20"
                          className="w-full p-1 border border-gray-300 rounded text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                          value={grade.ca1 || ''}
                          onChange={(e) => handleScoreChange(index, 'ca1', e.target.value)}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input 
                          type="number" 
                          min="0" max="20"
                          className="w-full p-1 border border-gray-300 rounded text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                          value={grade.ca2 || ''}
                          onChange={(e) => handleScoreChange(index, 'ca2', e.target.value)}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input 
                          type="number" 
                          min="0" max="60"
                          className="w-full p-1 border border-gray-300 rounded text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                          value={grade.exam || ''}
                          onChange={(e) => handleScoreChange(index, 'exam', e.target.value)}
                        />
                      </td>
                      <td className="px-6 py-4 font-mono font-medium">{total}</td>
                      <td className={cn("px-6 py-4", getGradeColor(letterGrade))}>{letterGrade}</td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => saveGrade(grade)}
                          disabled={saving === grade.student_id}
                          className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
                        >
                          <Save size={16} />
                          {saving === grade.student_id ? 'Saving...' : 'Save'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {grades.length === 0 && !loading && (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                      No students found in this class.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
