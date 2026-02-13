import { createSlice } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todos',

  initialState: [],

  reducers: {

    addTodo: (state, action) => {
      state.unshift(action.payload);
    },

    deleteTodo: (state, action) => {
      return state.filter(t => t.id !== action.payload);
    },

    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    }

  }
});

export const { addTodo, deleteTodo, toggleTodo } = todoSlice.actions;
export default todoSlice.reducer;
