import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlices';
import tasksReducer from './slices/tasksSlices ';
import { loadTasksFromLocalStorage, saveTasksToLocalStorage } from '../utils/localStorage';

const persisted = loadTasksFromLocalStorage();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
  },
  preloadedState: persisted
    ? {
        tasks: { items: persisted, status: 'idle', error: null },
      }
    : undefined,
});

store.subscribe(() => {
  try {
    const state = store.getState();
    if (state && state.tasks && state.tasks.items) {
      saveTasksToLocalStorage(state.tasks.items);
    }
  } catch (err) {
    console.warn('Error saving tasks', err);
  }
});

export default store;
