import React from "react";

type PokemonSortSelectorProps = {
  value: "asc" | "desc";
  onChange: (value: "asc" | "desc") => void;
};

export default function PokemonSortSelector({
  value,
  onChange,
}: PokemonSortSelectorProps) {
  return (
    <label style={{ display: "block", marginBottom: 12 }}>
      Orden:{' '}
      <select
        value={value}
        onChange={(event) =>
          onChange(event.target.value as "asc" | "desc")
        }
      >
        <option value="asc">asc</option>
        <option value="desc">desc</option>
      </select>
    </label>
  );
}
