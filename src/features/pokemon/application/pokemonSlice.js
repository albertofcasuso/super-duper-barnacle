import { createSlice } from '@reduxjs/toolkit';
import { pokemonApi } from '../data/pokemonApi';

const initialState = {
  items: [],
  status: 'idle',
  error: null,
};

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(pokemonApi.endpoints.getPokemonList.matchPending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addMatcher(pokemonApi.endpoints.getPokemonList.matchFulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.results;
      })
      .addMatcher(pokemonApi.endpoints.getPokemonList.matchRejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error?.message ?? 'Unknown error';
      });
  },
});

export const pokemonReducer = pokemonSlice.reducer;
