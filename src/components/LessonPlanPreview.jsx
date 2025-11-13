'use client';

export default function LessonPlanPreview({ plan }) {
  return (
    <div className="bg-white rounded-lg shadow-lg print:shadow-none">
      <style jsx global>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .no-print {
            display: none !important;
          }
          .print-page {
            page-break-after: always;
          }
          @page {
            margin: 1cm;
            size: A4;
          }
        }
      `}</style>

      <div className="p-8 print:p-6">
        <div className="text-center mb-8 border-b-4 border-blue-600 pb-6">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">DETAILED LESSON PLAN</h1>
            <p className="text-lg text-gray-600">Department of Education - Philippines</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold text-blue-900">{plan.school}</h2>
            <p className="text-gray-700 mt-1">Teacher: {plan.teacher}</p>
          </div>
        </div>

        <div className="space-y-6">
          <section className="border-l-4 border-blue-600 pl-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase">I. Lesson Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Grade Level:</p>
                <p className="font-semibold text-gray-900">{plan.gradeLevel}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Subject:</p>
                <p className="font-semibold text-gray-900">{plan.subject}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Quarter:</p>
                <p className="font-semibold text-gray-900">{plan.quarter}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Week:</p>
                <p className="font-semibold text-gray-900">{plan.week}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date:</p>
                <p className="font-semibold text-gray-900">{new Date(plan.date).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Time:</p>
                <p className="font-semibold text-gray-900">{plan.time}</p>
              </div>
            </div>
          </section>

          <section className="border-l-4 border-green-600 pl-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase">II. Learning Competency</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Learning Area/Topic:</p>
                <p className="text-gray-900">{plan.learningArea}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold">MELC (Most Essential Learning Competency):</p>
                <p className="text-gray-900 whitespace-pre-wrap">{plan.learningCompetency}</p>
              </div>
            </div>
          </section>

          <section className="border-l-4 border-yellow-600 pl-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase">III. Learning Objectives</h3>
            <div className="space-y-3">
              <div className="bg-blue-50 p-3 rounded">
                <p className="text-sm text-blue-800 font-semibold mb-1">A. Cognitive (Knowledge):</p>
                <p className="text-gray-900">{plan.objectives.cognitive}</p>
              </div>
              <div className="bg-green-50 p-3 rounded">
                <p className="text-sm text-green-800 font-semibold mb-1">B. Psychomotor (Skills):</p>
                <p className="text-gray-900">{plan.objectives.psychomotor}</p>
              </div>
              <div className="bg-purple-50 p-3 rounded">
                <p className="text-sm text-purple-800 font-semibold mb-1">C. Affective (Values/Attitudes):</p>
                <p className="text-gray-900">{plan.objectives.affective}</p>
              </div>
            </div>
          </section>

          <section className="border-l-4 border-purple-600 pl-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase">IV. Content and Resources</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Subject Matter/Content:</p>
                <p className="text-gray-900 whitespace-pre-wrap">{plan.content}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold">Learning Resources/Materials:</p>
                <p className="text-gray-900 whitespace-pre-wrap">{plan.learningResources}</p>
              </div>
            </div>
          </section>

          <section className="border-l-4 border-red-600 pl-4 print-page">
            <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase">V. Procedures (5E Instructional Model)</h3>
            <div className="space-y-4">
              <div className="border border-green-200 rounded-lg p-4 bg-green-50">
                <div className="flex items-center mb-2">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold mr-2">1</span>
                  <h4 className="font-bold text-green-900">ENGAGE (Introduction/Motivation)</h4>
                </div>
                <p className="text-gray-900 whitespace-pre-wrap ml-10">{plan.procedures.engage}</p>
              </div>

              <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                <div className="flex items-center mb-2">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold mr-2">2</span>
                  <h4 className="font-bold text-blue-900">EXPLORE (Activity/Exploration)</h4>
                </div>
                <p className="text-gray-900 whitespace-pre-wrap ml-10">{plan.procedures.explore}</p>
              </div>

              <div className="border border-yellow-200 rounded-lg p-4 bg-yellow-50">
                <div className="flex items-center mb-2">
                  <span className="bg-yellow-600 text-white px-3 py-1 rounded-full text-sm font-bold mr-2">3</span>
                  <h4 className="font-bold text-yellow-900">EXPLAIN (Discussion/Analysis)</h4>
                </div>
                <p className="text-gray-900 whitespace-pre-wrap ml-10">{plan.procedures.explain}</p>
              </div>

              <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
                <div className="flex items-center mb-2">
                  <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold mr-2">4</span>
                  <h4 className="font-bold text-purple-900">ELABORATE (Application/Deepening)</h4>
                </div>
                <p className="text-gray-900 whitespace-pre-wrap ml-10">{plan.procedures.elaborate}</p>
              </div>

              <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                <div className="flex items-center mb-2">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold mr-2">5</span>
                  <h4 className="font-bold text-red-900">EVALUATE (Assessment/Evaluation)</h4>
                </div>
                <p className="text-gray-900 whitespace-pre-wrap ml-10">{plan.procedures.evaluate}</p>
              </div>
            </div>
          </section>

          <section className="border-l-4 border-indigo-600 pl-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase">VI. Assessment</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-900 whitespace-pre-wrap">{plan.assessment}</p>
            </div>
          </section>

          {plan.assignment && (
            <section className="border-l-4 border-orange-600 pl-4">
              <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase">VII. Assignment/Agreement</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-900 whitespace-pre-wrap">{plan.assignment}</p>
              </div>
            </section>
          )}

          {plan.remarks && (
            <section className="border-l-4 border-gray-600 pl-4">
              <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase">VIII. Remarks and Reflections</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-900 whitespace-pre-wrap">{plan.remarks}</p>
              </div>
            </section>
          )}

          <div className="mt-8 pt-6 border-t-2 border-gray-300">
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="border-t-2 border-gray-900 pt-2 mt-12">
                  <p className="font-semibold text-gray-900">Teacher&apos;s Signature</p>
                  <p className="text-sm text-gray-600 mt-1">{plan.teacher}</p>
                </div>
              </div>
              <div className="text-center">
                <div className="border-t-2 border-gray-900 pt-2 mt-12">
                  <p className="font-semibold text-gray-900">Principal&apos;s Signature</p>
                  <p className="text-sm text-gray-600 mt-1">School Principal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="no-print bg-gray-50 p-6 border-t border-gray-200 rounded-b-lg">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => window.print()}
            className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-md"
          >
            Print Lesson Plan
          </button>
        </div>
      </div>
    </div>
  );
}
