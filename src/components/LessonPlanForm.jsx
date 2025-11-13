'use client';

import { useState, useEffect } from 'react';

const GRADE_LEVELS = [
  'Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6',
  'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'
];

const SUBJECTS = {
  'Kindergarten': ['Mother Tongue', 'Filipino', 'English', 'Mathematics', 'Makabansa'],
  'Grade 1-3': ['Mother Tongue', 'Filipino', 'English', 'Mathematics', 'Araling Panlipunan', 'Edukasyon sa Pagpapakatao', 'MAPEH', 'Edukasyong Pantahanan at Pangkabuhayan'],
  'Grade 4-6': ['Filipino', 'English', 'Mathematics', 'Science', 'Araling Panlipunan', 'Edukasyon sa Pagpapakatao', 'MAPEH', 'Edukasyong Pantahanan at Pangkabuhayan'],
  'Grade 7-10': ['Filipino', 'English', 'Mathematics', 'Science', 'Araling Panlipunan', 'Edukasyon sa Pagpapakatao', 'MAPEH', 'Technology and Livelihood Education'],
  'Grade 11-12': ['Core Subjects', 'Applied Subjects', 'Specialized Subjects']
};

const QUARTERS = ['1st Quarter', '2nd Quarter', '3rd Quarter', '4th Quarter'];

export default function LessonPlanForm({ onSave, initialData, isEditing }) {
  const [formData, setFormData] = useState({
    school: '',
    teacher: '',
    gradeLevel: '',
    subject: '',
    quarter: '',
    week: '',
    date: '',
    time: '',
    learningArea: '',
    learningCompetency: '',
    objectives: {
      cognitive: '',
      psychomotor: '',
      affective: ''
    },
    content: '',
    learningResources: '',
    procedures: {
      engage: '',
      explore: '',
      explain: '',
      elaborate: '',
      evaluate: ''
    },
    assessment: '',
    assignment: '',
    remarks: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const getSubjectsForGrade = () => {
    if (!formData.gradeLevel) return [];
    if (formData.gradeLevel === 'Kindergarten') return SUBJECTS['Kindergarten'];
    if (['Grade 1', 'Grade 2', 'Grade 3'].includes(formData.gradeLevel)) return SUBJECTS['Grade 1-3'];
    if (['Grade 4', 'Grade 5', 'Grade 6'].includes(formData.gradeLevel)) return SUBJECTS['Grade 4-6'];
    if (['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'].includes(formData.gradeLevel)) return SUBJECTS['Grade 7-10'];
    return SUBJECTS['Grade 11-12'];
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-8">
      <div className="border-b border-gray-200 pb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {isEditing ? 'Edit Lesson Plan' : 'Create New Lesson Plan'}
        </h2>
        <p className="text-gray-600">Fill in the details for your DepEd-aligned lesson plan</p>
      </div>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">1</span>
          School Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">School Name *</label>
            <input
              type="text"
              name="school"
              value={formData.school}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter school name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Teacher Name *</label>
            <input
              type="text"
              name="teacher"
              value={formData.teacher}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter teacher name"
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">2</span>
          Lesson Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Grade Level *</label>
            <select
              name="gradeLevel"
              value={formData.gradeLevel}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select grade level</option>
              {GRADE_LEVELS.map(grade => (
                <option key={grade} value={grade}>{grade}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              disabled={!formData.gradeLevel}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
            >
              <option value="">Select subject</option>
              {getSubjectsForGrade().map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Quarter *</label>
            <select
              name="quarter"
              value={formData.quarter}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select quarter</option>
              {QUARTERS.map(quarter => (
                <option key={quarter} value={quarter}>{quarter}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Week *</label>
            <input
              type="text"
              name="week"
              value={formData.week}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Week 1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time *</label>
            <input
              type="text"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 8:00 AM - 9:00 AM"
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">3</span>
          Learning Competencies
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Learning Area/Topic *</label>
            <input
              type="text"
              name="learningArea"
              value={formData.learningArea}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter the main topic or learning area"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Learning Competency (MELC) *</label>
            <textarea
              name="learningCompetency"
              value={formData.learningCompetency}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter the Most Essential Learning Competency code and description"
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">4</span>
          Learning Objectives
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cognitive (Knowledge) *</label>
            <textarea
              name="objectives.cognitive"
              value={formData.objectives.cognitive}
              onChange={handleChange}
              required
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="What students should know (e.g., identify, define, explain)"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Psychomotor (Skills) *</label>
            <textarea
              name="objectives.psychomotor"
              value={formData.objectives.psychomotor}
              onChange={handleChange}
              required
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="What students should be able to do (e.g., demonstrate, perform, create)"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Affective (Values/Attitudes) *</label>
            <textarea
              name="objectives.affective"
              value={formData.objectives.affective}
              onChange={handleChange}
              required
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="What values/attitudes students should develop (e.g., appreciate, value, demonstrate respect)"
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">5</span>
          Content and Resources
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Content/Subject Matter *</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe the lesson content and key concepts"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Learning Resources/Materials *</label>
            <textarea
              name="learningResources"
              value={formData.learningResources}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="List textbooks, worksheets, multimedia, manipulatives, etc."
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">6</span>
          Procedures (5E Instructional Model)
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold mr-2">ENGAGE</span>
              Introduction/Motivation *
            </label>
            <textarea
              name="procedures.engage"
              value={formData.procedures.engage}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="How will you capture students' attention and activate prior knowledge?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold mr-2">EXPLORE</span>
              Activity/Exploration *
            </label>
            <textarea
              name="procedures.explore"
              value={formData.procedures.explore}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="What hands-on activities will students do to explore the concept?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-semibold mr-2">EXPLAIN</span>
              Discussion/Analysis *
            </label>
            <textarea
              name="procedures.explain"
              value={formData.procedures.explain}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="How will you explain the concept and facilitate understanding?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-semibold mr-2">ELABORATE</span>
              Application/Deepening *
            </label>
            <textarea
              name="procedures.elaborate"
              value={formData.procedures.elaborate}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="How will students apply and deepen their understanding?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-semibold mr-2">EVALUATE</span>
              Assessment/Evaluation *
            </label>
            <textarea
              name="procedures.evaluate"
              value={formData.procedures.evaluate}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="How will you assess student learning during the lesson?"
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">7</span>
          Assessment and Assignment
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Assessment Methods *</label>
            <textarea
              name="assessment"
              value={formData.assessment}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe formative and summative assessment strategies (quizzes, observations, rubrics, etc.)"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Assignment/Agreement</label>
            <textarea
              name="assignment"
              value={formData.assignment}
              onChange={handleChange}
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Homework, projects, or follow-up activities (optional)"
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">8</span>
          Remarks and Reflections
        </h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Teacher&apos;s Remarks/Reflections</label>
          <textarea
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Notes on lesson effectiveness, areas for improvement, student engagement, etc. (optional)"
          />
        </div>
      </section>

      <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
        <button
          type="submit"
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
        >
          {isEditing ? 'Update Lesson Plan' : 'Save Lesson Plan'}
        </button>
      </div>
    </form>
  );
}
