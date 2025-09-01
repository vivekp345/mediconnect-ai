import React, { useState } from 'react';

import { useReminderStore } from '../stores/reminderStore';

const AddReminderModal = ({ isOpen, onClose }) => {
  const addReminder = useReminderStore((state) => state.addReminder);
  
  const [medicineName, setMedicineName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('');

  const handleSave = () => {
    if (!medicineName || !time) {
      alert('Please fill in at least the medicine name and time.');
      return;
    }
    addReminder({
      id: Date.now(),
      name: medicineName,
      dosage: dosage,
      time: time,
      frequency: 'Daily',
      instruction: 'After Breakfast',
    });
    onClose();
    setMedicineName('');
    setDosage('');
    setTime('');
  };

  if (!isOpen) return null;

  // This is the full JSX for the modal's appearance
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Add New Reminder</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl">&times;</button>
          </div>

          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="e.g., Metformin" 
              value={medicineName} 
              onChange={e => setMedicineName(e.target.value)} 
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" 
            />
            <input 
              type="text" 
              placeholder="500 mg" 
              value={dosage} 
              onChange={e => setDosage(e.target.value)} 
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" 
            />
            <input 
              type="time" 
              value={time} 
              onChange={e => setTime(e.target.value)} 
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" 
            />
            <div className="p-4 text-center bg-gray-100 rounded-md border">
              <p className="text-sm text-gray-500">Image upload coming soon...</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 px-6 py-4 rounded-b-lg border-t">
          <button 
            onClick={handleSave} 
            className="w-full py-3 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600 transition-colors"
          >
            Save Reminder
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddReminderModal;