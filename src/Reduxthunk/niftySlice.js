// niftySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk
export const fetchNiftyData = createAsyncThunk(
  "nifty/fetchNiftyData",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("http://localhost:5000/api/nifty"); // calls your Express backend
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);


