import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { buildPokemonFromApi } from '../domain/entities/pokemon';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
  endpoints: (builder) => ({
    getPokemonList: builder.query({
      query: (limit = 10) => `pokemon?limit=${limit}`,
      transformResponse: (response) => ({
        results: response.results.map(buildPokemonFromApi),
      }),
    }),
  }),
});

export const { useGetPokemonListQuery } = pokemonApi;
