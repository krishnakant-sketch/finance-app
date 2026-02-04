// src/features/api/apiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000' }),
  tagTypes: ['Investments'], // used for cache invalidation
  endpoints: (builder) => ({
    // GET query
    getInvestments: builder.query({
      query: (userId) => `/investments/${userId}`,
      providesTags: ['Investments'],
    }),

    // POST mutation
    addInvestment: builder.mutation({
      query: ({ fund, amount, userId }) => ({
        url: '/invest',
        method: 'POST',
        body: { fund, amount, userId },
      }),
      invalidatesTags: ['Investments'], // refetch GET after POST
    }),
  }),
});

export const { useGetInvestmentsQuery, useAddInvestmentMutation } = apiSlice;
