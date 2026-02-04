import { api } from "../../../app/api";
import {
  buildPokemonFromApi,
  type PokemonApiItem,
  type PokemonList,
} from "../domain/entities/pokemon";

type PokemonListApiResponse = {
  results: PokemonApiItem[];
};

type PokemonFiltersResponse = {
  filters: number[];
};

export const pokemonApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPokemonList: builder.query<PokemonList, number | void>({
      query: (limit = 10) => `pokemon?limit=${limit}`,
      transformResponse: (response: PokemonListApiResponse): PokemonList => ({
        results: response.results.map(buildPokemonFromApi),
      }),
    }),
    getPokemonFilters: builder.query<PokemonFiltersResponse, void>({
      queryFn: async () => {
        try {
          const response = await fetch("/filters");
          if (!response.ok) {
            return {
              error: {
                status: response.status,
                data: await response.text(),
              },
            };
          }
          const data = (await response.json()) as PokemonFiltersResponse;
          return { data };
        } catch (error) {
          return {
            error: {
              status: "FETCH_ERROR",
              data: error,
            },
          };
        }
      },
    }),
  }),
  overrideExisting: false,
});

export const { useGetPokemonListQuery, useGetPokemonFiltersQuery } = pokemonApi;
