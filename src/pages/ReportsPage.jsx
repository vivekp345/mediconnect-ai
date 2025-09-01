import React from 'react';

// Mock data for the reports list
const mockReports = [
  { id: 1, date: '12 Aug 2025', doctor: 'Dr. R. Sharma', hospital: 'City Care Hospital' },
  { id: 2, date: '28 Jul 2025', doctor: 'Dr. A. Khan', hospital: 'Green Valley Clinic' },
  { id: 3, date: '10 Jun 2025', doctor: 'Dr. P. Nair', hospital: 'Sunrise Hospital' },
];

const ReportsPage = () => {
  return (
    // Main container with responsive padding
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="text-2xl font-bold text-gray-800">Reports & Insights</h1>
      <p className="text-gray-500 mb-6">Upload, view, and understand your medical reports.</p>

      {/* Responsive layout: 1 column on mobile, 2 on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
        
        {/* Left Column (Upload and List) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upload Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <p className="text-lg font-semibold text-gray-700 mb-2">Drag & drop reports here</p>
            <p className="text-gray-500 mb-4">PDF or images (JPG, PNG)</p>
            <button className="px-6 py-2 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600">
              Choose File
            </button>
          </div>

          {/* Past Reports Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Past Reports</h2>
            <div className="space-y-3">
              {mockReports.map(report => (
                <div key={report.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-semibold">{report.date}</p>
                    <p className="text-sm text-gray-600">{`${report.doctor}, ${report.hospital}`}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button className="text-sm font-medium text-blue-600 hover:underline">View</button>
                    <button className="text-sm font-medium text-teal-600 hover:underline">Download</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Insights) */}
        <div className="space-y-6 mt-6 lg:mt-0">
          {/* AI Summary Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">AI Summary</h2>
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-gray-700">Blood Pressure</h3>
                <p className="text-sm text-gray-600">Your BP is mostly stable. Keep taking your medicines and walk 20 minutes daily.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700">Diet Tip</h3>
                <p className="text-sm text-gray-600">Add vegetables to lunch and dinner. Avoid sweet drinks.</p>
              </div>
            </div>
          </div>
          {/* Vitals Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Vitals</h2>
            <div className="space-y-4">
                <p className="text-center text-gray-500">[Graph placeholder]</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReportsPage;