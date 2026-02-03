export type Pokemon = {
  id: string;
  name: string;
  url: string;
};

export type PokemonList = {
  results: Pokemon[];
};

export type PokemonApiItem = {
  name: string;
  url: string;
};

export function buildPokemonFromApi(apiItem: PokemonApiItem): Pokemon {
  const idMatch = apiItem.url.match(/\/pokemon\/(\d+)\/?$/);
  return {
    id: idMatch ? idMatch[1] : apiItem.name,
    name: apiItem.name,
    url: apiItem.url,
  };
}
