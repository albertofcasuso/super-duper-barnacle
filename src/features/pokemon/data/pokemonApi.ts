import { api } from "../../../app/api";
import {
  buildPokemonFromApi,
  type PokemonApiItem,
  type PokemonList,
} from "../domain/entities/pokemon";

type PokemonListApiResponse = {
  results: PokemonApiItem[];
};

export const pokemonApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPokemonList: builder.query<PokemonList, number | void>({
      query: (limit = 10) => `pokemon?limit=${limit}`,
      transformResponse: (response: PokemonListApiResponse): PokemonList => ({
        results: response.results.map(buildPokemonFromApi),
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetPokemonListQuery } = pokemonApi;
