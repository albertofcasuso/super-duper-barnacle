import React from 'react';
import { usePokemonListVM } from '../hooks/usePokemonListVM';
import PokemonListItem from './PokemonListItem';

export default function PokemonList() {
  const { items, isLoading, isError, error } = usePokemonListVM(10);

  if (isLoading) return <p>Cargando...</p>;
  if (isError) return <p>Error: {error}</p>;

  return (
    <ul style={{ paddingLeft: 16 }}>
      {items.map((pokemon) => (
        <PokemonListItem key={pokemon.id} pokemon={pokemon} />
      ))}
    </ul>
  );
}
