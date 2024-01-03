import { createAsyncThunk, createSlice, current, nanoid } from "@reduxjs/toolkit";

export interface CounterState {
  user:any;
  userApiData:any
}
const initialState: CounterState = {
  user:[],
  userApiData:[]
};

const Slices: any = createSlice({
  name: "abcd",
  initialState,
  reducers: {
  },
});
export const { addUser } = Slices.actions;
export default Slices.reducer;
