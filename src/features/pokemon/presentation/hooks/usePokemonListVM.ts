import { useEffect, useMemo, useState } from "react";
import {
  useGetPokemonFiltersQuery,
  useGetPokemonListQuery,
} from "../../data/pokemonApi";

const DEFAULT_LIMIT_OPTIONS = [1, 5, 10, 20, 50, 100];

export function usePokemonListVM(initialLimit = 10) {
  const [limit, setLimit] = useState(initialLimit);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [query, setQuery] = useState("");
  const { data, isLoading, isError, error } = useGetPokemonListQuery(limit);
  const { data: filtersData } = useGetPokemonFiltersQuery();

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
    copy.sort((a, b) => {
      const aId = typeof a.id === "number" ? a.id : 0;
      const bId = typeof b.id === "number" ? b.id : 0;
      return sortOrder === "asc" ? aId - bId : bId - aId;
    });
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

  const limitOptions = useMemo(() => {
    if (!filtersData?.filters) return DEFAULT_LIMIT_OPTIONS;
    const numeric = filtersData.filters.filter(
      (value: unknown) => typeof value === "number"
    );
    return numeric.length > 0 ? numeric : DEFAULT_LIMIT_OPTIONS;
  }, [filtersData]);

  useEffect(() => {
    if (limitOptions.length === 0) return;
    if (!limitOptions.includes(limit)) {
      setLimit(limitOptions[0]);
    }
  }, [limitOptions, limit]);

  return {
    limit,
    setLimit,
    limitOptions,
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
