import { useMemo, useState } from "react";
import { useGetPokemonListQuery } from "../../data/pokemonApi";

export function usePokemonListVM(initialLimit = 10) {
  const [limit, setLimit] = useState(initialLimit);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [query, setQuery] = useState("");
  
  const { data, isLoading, isError, error } = useGetPokemonListQuery(limit);

  const items = data?.results ?? [];

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return items;
    return items.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(normalizedQuery)
    );
  }, [items, query]);

  const sortedItems = useMemo(() => {
    const copy = [...filteredItems];
    copy.sort((a, b) =>
      sortOrder === "asc" ? a.id - b.id : b.id - a.id
    );
    return copy;
  }, [filteredItems, sortOrder]);
  
  const status = isLoading
    ? "loading"
    : isError
      ? "failed"
      : data
        ? "succeeded"
        : "idle";

  const errorMessage =
    error && "status" in error
      ? typeof error.data === "string"
        ? error.data
        : "Unknown error"
      : (error?.message ?? null);

  return {
    limit,
    setLimit,
    sortOrder,
    setSortOrder,
    query,
    setQuery,
    items: sortedItems,
    status,
    error: errorMessage,
    isLoading,
    isError,
  };
}
