// src/api/pokemon.js
import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import api from "./axios";
import { imageForId } from "../utils/image";

// ---- (kept) First 151 list, if you still use it somewhere else ----
const fetchPokemonList = async () => {
  const { data } = await api.get("/pokemon", {
    params: { limit: 151, offset: 0 },
  });
  return data.results.map((p) => {
    const match = p.url.match(/\/pokemon\/(\d+)\/?$/);
    const id = match ? Number(match[1]) : null;
    return { id, name: p.name, image: id ? imageForId(id) : null };
  });
};
export function usePokemonList() {
  return useQuery({
    queryKey: ["pokemon", "list", 151],
    queryFn: fetchPokemonList,
  });
}

// ---- NEW: Fetch ALL Pokémon via infinite pagination ----
const normalize = (results) =>
  results
    .map((p) => {
      const m = p.url.match(/\/pokemon\/(\d+)\/?$/);
      if (!m) return null;
      const id = Number(m[1]);
      return { id, name: p.name, image: imageForId(id) };
    })
    .filter(Boolean)
    .sort((a, b) => a.id - b.id);

const fetchPokemonPage = async ({
  pageParam = "/pokemon?limit=200&offset=0",
}) => {
  // pageParam may be absolute (data.next) or relative; axios handles absolute URLs fine.
  const { data } = await api.get(pageParam);
  return {
    items: normalize(data.results),
    next: data.next, // full URL to the next page or null
  };
};

export function usePokemonListAll() {
  const query = useInfiniteQuery({
    queryKey: ["pokemon", "list", "all"],
    queryFn: fetchPokemonPage,
    initialPageParam: "/pokemon?limit=200&offset=0",
    getNextPageParam: (lastPage) => lastPage.next ?? undefined,
    staleTime: 1000 * 60 * 60,
  });

  // Auto-fetch all pages progressively (tiny neat trick)
  const { fetchNextPage, hasNextPage, isFetchingNextPage } = query;
  if (hasNextPage && !isFetchingNextPage) {
    // this runs during render safely because tanstack batches; alternatively put inside useEffect
    // but it’s fine here since flags prevent loops.
    fetchNextPage();
  }

  const flat = query.data?.pages?.flatMap((p) => p.items) ?? [];

  return {
    data: flat,
    isLoading: query.status === "pending" && flat.length === 0,
    isFetching: query.isFetching,
  };
}
