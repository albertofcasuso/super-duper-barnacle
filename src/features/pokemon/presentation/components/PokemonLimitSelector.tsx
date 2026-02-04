import React from 'react';

type PokemonLimitSelectorProps = {
  value: number;
  options: number[];
  onChange: (value: number) => void;
};

export default function PokemonLimitSelector({
  value,
  options,
  onChange,
}: PokemonLimitSelectorProps) {
  return (
    <label style={{ display: 'block', marginBottom: 12 }}>
      Cantidad:{' '}
      <select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
