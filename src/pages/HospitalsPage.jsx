import React from 'react';

// Mock data for the hospital list
const mockHospitals = [
  { id: 1, name: 'Green Valley General Hospital', type: 'Government', distance: '1.2 km', eta: '6 min', available: '24x7 Available', rating: 4.4, isRecommended: true },
  { id: 2, name: 'Metro Multi-Speciality Center', type: 'Private', distance: '3.8 km', eta: '14 min', available: '24x7 Available', rating: 4.7, isRecommended: false },
  { id: 3, name: 'City Community Clinic', type: 'Government', distance: '0.9 km', eta: '4 min', available: 'Open 9am-9pm', rating: 4.1, isRecommended: false },
];

const FilterChip = ({ label, icon }) => (
  <button className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-100">
    <span className="mr-2">{icon}</span> {label}
  </button>
);

const HospitalCard = ({ data }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
    <div className="mb-2">
      <h3 className="text-lg font-semibold text-gray-900">{data.name}</h3>
      <div className="flex items-center space-x-2 mt-1">
        <span className="text-xs font-medium bg-gray-100 text-gray-700 px-2 py-1 rounded-full">{data.type}</span>
        {data.isRecommended && <span className="text-xs font-medium bg-teal-100 text-teal-700 px-2 py-1 rounded-full">✨ AI Recommended</span>}
      </div>
    </div>
    
    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
      <p><strong>Distance:</strong> {data.distance}</p>
      <p><strong>ETA:</strong> {data.eta}</p>
      <p><strong>Availability:</strong> {data.available}</p>
      <p><strong>Rating:</strong> ⭐ {data.rating}</p>
    </div>

    <div className="flex items-center justify-end space-x-2">
      <button className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-md">View Details</button>
      <button className="px-4 py-2 text-sm font-semibold text-teal-600 hover:bg-teal-50 rounded-md">Call</button>
      <button className="px-4 py-2 text-sm font-semibold text-white bg-teal-500 hover:bg-teal-600 rounded-md">Directions</button>
    </div>
  </div>
);

const HospitalsPage = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <h1 className="text-2xl font-bold text-gray-800">Hospitals Near You</h1>
      <p className="text-gray-500 mb-6">AI-powered recommendations based on symptoms you entered.</p>

      {/* Search Bar */}
      <div className="flex items-center space-x-2 mb-4">
        <input 
          type="text" 
          placeholder="Search by hospital name or location"
          className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
        <button className="px-4 py-3 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600">
          Search
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex space-x-2 overflow-x-auto pb-4 mb-6">
        <FilterChip icon="⚡️" label="Emergency" />
        <FilterChip icon="✨" label="AI Recommended" />
        <FilterChip icon="💰" label="Free/Low-Cost" />
      </div>

      {/* Hospital List */}
      <div className="space-y-4">
        {mockHospitals.map(hospital => <HospitalCard key={hospital.id} data={hospital} />)}
      </div>
    </div>
  );
};

export default HospitalsPage;