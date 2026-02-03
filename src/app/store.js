import { configureStore } from '@reduxjs/toolkit';
import { pokemonApi } from '../features/pokemon/data/pokemonApi';
import { pokemonReducer } from '../features/pokemon/application/pokemonSlice';

export const store = configureStore({
  reducer: {
    [pokemonApi.reducerPath]: pokemonApi.reducer,
    pokemon: pokemonReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(pokemonApi.middleware),
});
