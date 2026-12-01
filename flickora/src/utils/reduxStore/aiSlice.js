import { createSlice } from '@reduxjs/toolkit'

 const aiSlice = createSlice({
  name: 'ai',
  initialState :{   
     searchTerm  : null
 },
  reducers: {
    addSearchTerm : (state,action)=>{
        state.searchTerm = action.payload;
    }

  }
})

export const {addSearchTerm}=aiSlice.actions
export default aiSlice.reducer