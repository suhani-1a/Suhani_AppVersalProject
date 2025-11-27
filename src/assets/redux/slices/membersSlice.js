import { createSlice } from "@reduxjs/toolkit";

const initialMembers = [
  {
    id: 1,
    name: "Alice",
    status: "Working",
    tasks: [],
  },
  {
    id: 2,
    name: "Bob",
    status: "Offline",
    tasks: [],
  },
];

const membersSlice = createSlice({
  name: "members",
  initialState: {
    all: initialMembers,
  },
  reducers: {
    updateStatus: (state, action) => {
      const { userId, status } = action.payload;
      const member = state.all.find((m) => m.id === userId);
      if (member) member.status = status;
    },

    assignTask: (state, action) => {
      const { userId, title, due } = action.payload;
      const member = state.all.find((m) => m.id === userId);
      if (member && member.tasks) {
        member.tasks.push({
          id: Date.now() + Math.random(),
          title,
          due,
          progress: 0,
        });
      }
    },

    updateTaskProgress: (state, action) => {
      const { userId, taskId, value } = action.payload;
      const member = state.all.find((m) => m.id === userId);
      const task = member?.tasks.find((t) => t.id === taskId);
      if (task) task.progress = value;
    },
  },
});

export const { updateStatus, assignTask, updateTaskProgress } =
  membersSlice.actions;
export default membersSlice.reducer;
