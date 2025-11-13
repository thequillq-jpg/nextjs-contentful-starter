'use client';

export default function LessonPlanList({ plans, onView, onEdit, onDelete }) {
  if (plans.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 text-center">
        <div className="max-w-md mx-auto">
          <svg className="mx-auto h-24 w-24 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Lesson Plans Yet</h3>
          <p className="text-gray-600 mb-6">Start creating your first lesson plan to see it here.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Your First Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">My Lesson Plans</h2>
        <p className="text-gray-600">You have {plans.length} lesson plan{plans.length !== 1 ? 's' : ''} saved</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-200"
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4">
              <h3 className="text-lg font-bold text-white truncate">{plan.learningArea}</h3>
              <p className="text-blue-100 text-sm">{plan.subject}</p>
            </div>

            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-gray-600 text-xs">Grade Level</p>
                  <p className="font-semibold text-gray-900">{plan.gradeLevel}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-xs">Quarter</p>
                  <p className="font-semibold text-gray-900">{plan.quarter}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-xs">Week</p>
                  <p className="font-semibold text-gray-900">{plan.week}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-xs">Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(plan.date).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3">
                <p className="text-gray-600 text-xs mb-1">Teacher</p>
                <p className="font-medium text-gray-900 text-sm">{plan.teacher}</p>
              </div>

              <div className="border-t border-gray-200 pt-3">
                <p className="text-gray-600 text-xs mb-1">Learning Competency</p>
                <p className="text-gray-900 text-sm line-clamp-2">{plan.learningCompetency}</p>
              </div>
            </div>

            <div className="bg-gray-50 px-4 py-3 flex justify-between items-center border-t border-gray-200">
              <button
                onClick={() => onView(plan)}
                className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
              >
                View
              </button>
              <div className="flex space-x-2">
                <button
                  onClick={() => onEdit(plan)}
                  className="px-3 py-1.5 bg-yellow-500 text-white text-sm font-medium rounded hover:bg-yellow-600 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this lesson plan?')) {
                      onDelete(plan.id);
                    }
                  }}
                  className="px-3 py-1.5 bg-red-500 text-white text-sm font-medium rounded hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
