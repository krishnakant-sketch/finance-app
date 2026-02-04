import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { fetchNiftyData } from "./niftySlice";


const niftySlice = createSlice({
  name: "nifty",
  initialState: {
    loading: false,
    data: null,
    error: null,
  },
  reducers: {}, // if you want extra manual reducers
  extraReducers: (builder) => {
    builder
      .addCase(fetchNiftyData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNiftyData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchNiftyData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default niftySlice.reducer;
