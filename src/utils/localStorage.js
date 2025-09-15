export const loadTasksFromLocalStorage = () => {
  try {
    const raw = localStorage.getItem('ptm_tasks_v1');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to load tasks from localStorage', err);
    return null;
  }
};

export const saveTasksToLocalStorage = (tasks) => {
  try {
    localStorage.setItem('ptm_tasks_v1', JSON.stringify(tasks));
  } catch (err) {
    console.warn('Failed to save tasks to localStorage', err);
  }
};
