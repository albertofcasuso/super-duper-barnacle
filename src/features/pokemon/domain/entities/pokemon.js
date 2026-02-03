/**
 * Entidad de dominio Pokemon.
 * @typedef {{ id: string, name: string, url: string }} Pokemon
 */

export function buildPokemonFromApi(apiItem) {
  const idMatch = apiItem.url.match(/\/pokemon\/(\d+)\/?$/);
  return {
    id: idMatch ? idMatch[1] : apiItem.name,
    name: apiItem.name,
    url: apiItem.url,
  };
}
