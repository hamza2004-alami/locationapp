import { createSlice } from "@reduxjs/toolkit";

const appareilSlice = createSlice({
  name: "appareils",
  initialState: [],
  reducers: {
    addAppareil: (state, action) => { state.push(action.payload); },
    removeAppareil: (state, action) => {
      return state.filter(app => app.num !== action.payload);
    },
  },
});

export const { addAppareil, removeAppareil } = appareilSlice.actions;
export default appareilSlice.reducer;
