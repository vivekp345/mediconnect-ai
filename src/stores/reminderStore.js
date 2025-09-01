import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // <-- 1. Import the 'persist' middleware

// Dummy data is no longer needed here, as the data will be loaded from storage
// const initialReminders = [ ... ];

export const useReminderStore = create(
  // 2. Wrap your store's definition with the persist function
  persist(
    (set) => ({
      // The State (our data)
      reminders: [], // Start with an empty array

      // Actions (functions to modify the state)
      addReminder: (newReminder) => set((state) => ({
        reminders: [...state.reminders, newReminder]
      })),

      deleteReminder: (idToDelete) => set((state) => ({
        reminders: state.reminders.filter(reminder => reminder.id !== idToDelete)
      })),
    }),
    {
      // 3. Provide a unique name for the storage key
      name: 'reminder-storage',
    }
  )
);