import React from 'react';

const LIMIT_OPTIONS = [1, 10, 20, 30, 40, 50, 100];

type PokemonLimitSelectorProps = {
  value: number;
  onChange: (value: number) => void;
};

export default function PokemonLimitSelector({
  value,
  onChange,
}: PokemonLimitSelectorProps) {
  return (
    <label style={{ display: 'block', marginBottom: 12 }}>
      Cantidad:{' '}
      <select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {LIMIT_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
