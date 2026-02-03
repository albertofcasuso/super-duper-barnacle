import React from "react";

type PokemonSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function PokemonSearchInput({
  value,
  onChange,
}: PokemonSearchInputProps) {
  return (
    <label style={{ display: "block", marginBottom: 12 }}>
      Buscar:{' '}
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Nombre del pokemon"
      />
    </label>
  );
}
