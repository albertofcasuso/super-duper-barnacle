import React from 'react';
import { usePokemonListVM } from '../hooks/usePokemonListVM';
import PokemonListItem from './PokemonListItem';
import PokemonLimitSelector from './PokemonLimitSelector';
import PokemonSortSelector from './PokemonSortSelector';
import PokemonSearchInput from './PokemonSearchInput';

export default function PokemonList() {
  const {
    limit,
    setLimit,
    limitOptions,
    sortOrder,
    setSortOrder,
    query,
    setQuery,
    items,
    isLoading,
    isError,
    error,
  } = usePokemonListVM(10);

  if (isLoading) return <p>Cargando...</p>;
  if (isError) return <p>Error: {error}</p>;

  return (
    <>
      <PokemonSearchInput value={query} onChange={setQuery} />
      <PokemonLimitSelector
        value={limit}
        options={limitOptions}
        onChange={setLimit}
      />
      <PokemonSortSelector value={sortOrder} onChange={setSortOrder} />
      <ul style={{ paddingLeft: 16 }}>
        {items.map((pokemon) => (
          <PokemonListItem key={pokemon.id} pokemon={pokemon} />
        ))}
      </ul>
    </>
  );
}
