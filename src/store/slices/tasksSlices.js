import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchMockTodos } from '../../utils/api';

// Fetch initial tasks from mock API (jsonplaceholder)
export const fetchInitialTasks = createAsyncThunk('tasks/fetchInitial', async (_, thunkAPI) => {
  const todos = await fetchMockTodos(10);
  return todos.map((t) => ({
    id: `api-${t.id}`,
    title: t.title,
    description: '',
    priority: 'low',
    completed: !!t.completed,
  }));
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ title, description, priority }) {
        return {
          payload: {
            id: Date.now().toString(),
            title,
            description,
            priority,
            completed: false,
          },
        };
      },
    },
    toggleComplete(state, action) {
      const t = state.items.find((x) => x.id === action.payload);
      if (t) t.completed = !t.completed;
    },
    deleteTask(state, action) {
      state.items = state.items.filter((x) => x.id !== action.payload);
    },
    updateTask(state, action) {
      const idx = state.items.findIndex((x) => x.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    setTasks(state, action) {
      state.items = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchInitialTasks.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchInitialTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // merge API tasks but don't duplicate
        const newApi = action.payload.filter((apiT) => !state.items.some((s) => s.id === apiT.id));
        state.items = [...newApi, ...state.items];
      })
      .addCase(fetchInitialTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { addTask, toggleComplete, deleteTask, updateTask, setTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
