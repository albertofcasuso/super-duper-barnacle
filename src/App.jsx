import React from 'react';
import PokemonPage from './features/pokemon/presentation/pages/PokemonPage';

export default function App() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>Pokemon List</h1>
      <PokemonPage />
    </main>
  );
}
