import React from 'react';
import type { Pokemon } from '../../domain/entities/pokemon';

type Props = {
  pokemon: Pokemon;
};

export default function PokemonListItem({ pokemon }: Props) {
  return (
    <li>
      {pokemon.name} <small style={{ opacity: 0.6 }}>#{pokemon.id}</small>
    </li>
  );
}
