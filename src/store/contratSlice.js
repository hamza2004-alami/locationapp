import { createSlice } from "@reduxjs/toolkit";

const contratSlice = createSlice({
  name: "contrats",
  initialState: [],
  reducers: {
    // ➕ إضافة عقد جديد
    addContrat: (state, action) => {
      state.push(action.payload);
    },

    // ❌ حذف عقد حسب الرقم
    removeContrat: (state, action) => {
      return state.filter(c => c.num !== action.payload);
    },

    // ✏️ تعديل عقد موجود
    updateContrat: (state, action) => {
      const { num, updatedData } = action.payload;
      const index = state.findIndex(c => c.num === num);
      if (index !== -1) {
        state[index] = { ...state[index], ...updatedData };
      }
    },
  },
});

export const { addContrat, removeContrat, updateContrat } = contratSlice.actions;
export default contratSlice.reducer;
