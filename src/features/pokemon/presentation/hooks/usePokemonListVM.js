import { useSelector } from 'react-redux';
import { useGetPokemonListQuery } from '../../data/pokemonApi';

export function usePokemonListVM(limit = 10) {
  useGetPokemonListQuery(limit);

  const items = useSelector((state) => state.pokemon.items);
  const status = useSelector((state) => state.pokemon.status);
  const error = useSelector((state) => state.pokemon.error);

  return {
    items,
    status,
    error,
    isLoading: status === 'loading',
    isError: status === 'failed',
  };
}
