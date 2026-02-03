/**
 * Contrato de repositorio de dominio para Pokemon.
 * En este ejemplo lo implementa RTK Query en la capa data.
 */

export const PokemonRepository = {
  /**
   * @returns {Promise<{ results: import('../entities/pokemon').Pokemon[] }>} 
   */
  getPokemonList: async () => {
    throw new Error('Not implemented');
  },
};
