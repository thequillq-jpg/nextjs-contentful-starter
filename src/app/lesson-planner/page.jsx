'use client';

import { useState, useEffect } from 'react';
import LessonPlanForm from '../../components/LessonPlanForm';
import LessonPlanPreview from '../../components/LessonPlanPreview';
import LessonPlanList from '../../components/LessonPlanList';

export default function LessonPlannerPage() {
  const [currentView, setCurrentView] = useState('form');
  const [lessonPlans, setLessonPlans] = useState([]);
  const [currentPlan, setCurrentPlan] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('lessonPlans');
    if (saved) {
      setLessonPlans(JSON.parse(saved));
    }
  }, []);

  const saveLessonPlan = (plan) => {
    let updatedPlans;
    if (editingId) {
      updatedPlans = lessonPlans.map(p => p.id === editingId ? { ...plan, id: editingId } : p);
      setEditingId(null);
    } else {
      const newPlan = { ...plan, id: Date.now().toString() };
      updatedPlans = [...lessonPlans, newPlan];
    }
    setLessonPlans(updatedPlans);
    localStorage.setItem('lessonPlans', JSON.stringify(updatedPlans));
    setCurrentPlan(editingId ? { ...plan, id: editingId } : updatedPlans[updatedPlans.length - 1]);
    setCurrentView('preview');
  };

  const deleteLessonPlan = (id) => {
    const updatedPlans = lessonPlans.filter(p => p.id !== id);
    setLessonPlans(updatedPlans);
    localStorage.setItem('lessonPlans', JSON.stringify(updatedPlans));
  };

  const editLessonPlan = (plan) => {
    setEditingId(plan.id);
    setCurrentPlan(plan);
    setCurrentView('form');
  };

  const viewLessonPlan = (plan) => {
    setCurrentPlan(plan);
    setCurrentView('preview');
  };

  const createNew = () => {
    setEditingId(null);
    setCurrentPlan(null);
    setCurrentView('form');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold">Philippines Lesson Planner</h1>
          <p className="text-blue-100 mt-1">DepEd-Aligned Lesson Planning Tool</p>
        </div>
      </header>

      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 py-4">
            <button
              onClick={createNew}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'form' && !editingId
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Create New Plan
            </button>
            <button
              onClick={() => setCurrentView('list')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              My Lesson Plans ({lessonPlans.length})
            </button>
            {currentView === 'preview' && (
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
              >
                Print Lesson Plan
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'form' && (
          <LessonPlanForm
            onSave={saveLessonPlan}
            initialData={editingId ? currentPlan : null}
            isEditing={!!editingId}
          />
        )}
        {currentView === 'list' && (
          <LessonPlanList
            plans={lessonPlans}
            onView={viewLessonPlan}
            onEdit={editLessonPlan}
            onDelete={deleteLessonPlan}
          />
        )}
        {currentView === 'preview' && currentPlan && (
          <LessonPlanPreview plan={currentPlan} />
        )}
      </main>
    </div>
  );
}
