import React, { useState } from 'react';
import AddReminderModal from '../components/AddReminderModal';
import { useReminderStore } from '../stores/reminderStore'; // <-- 1. Import the store

const ReminderPage = () => {
  // 2. Get state and actions from the Zustand store
  const { reminders, deleteReminder } = useReminderStore();
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative min-h-full bg-gray-50">
      {/* 3. The modal now only needs to know how to close itself */}
      <AddReminderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800">Medicine Reminder Manager</h1>
        <p className="text-gray-500 mb-6">Clear times, doses, and easy controls.</p>

        <div className="space-y-4">
          {reminders.map(reminder => (
            <div key={reminder.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{reminder.name}</h3>
                  <p className="text-sm text-gray-500">{`${reminder.dosage} · ${reminder.frequency} · ${reminder.instruction}`}</p>
                  <p className="text-lg font-bold text-teal-600 mt-1">{reminder.time}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="text-blue-500 text-sm font-semibold">Edit</button>
                  {/* 4. Use the delete function from the store */}
                  <button onClick={() => deleteReminder(reminder.id)} className="text-red-500 text-sm font-semibold">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 right-6 md:bottom-6 md:right-[calc(50%-13rem)] bg-teal-500 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-teal-600"
      >
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
      </button>
    </div>
  );
};

export default ReminderPage;