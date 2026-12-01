import { createSlice } from '@reduxjs/toolkit';

const userSetting = createSlice({
  name: 'userSetting',
  initialState: {
    userLanguage: 'en',
  },
  reducers: {
    addUserLanguage: (state, action) => {
      state.userLanguage = action.payload;
    },
  },
});

export const { addUserLanguage } = userSetting.actions;
export default userSetting.reducer;
