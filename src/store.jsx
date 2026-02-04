// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../src/apiSlice';
import niftyReducer from './Reduxthunk/thunkSlice';

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer, // RTK Query slice
    nifty: niftyReducer,                      // ✅ add your thunk reducer here
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
