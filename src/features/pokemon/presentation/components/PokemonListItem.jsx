import React from 'react';

export default function PokemonListItem({ pokemon }) {
  return (
    <li>
      {pokemon.name} <small style={{ opacity: 0.6 }}>#{pokemon.id}</small>
    </li>
  );
}
