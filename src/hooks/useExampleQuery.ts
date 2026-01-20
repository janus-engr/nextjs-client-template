"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/fetcher";

type ExampleResponse = {
  items: { id: number; name: string }[];
};

export function useExampleQuery() {
  return useQuery<ExampleResponse>({
    queryKey: ["example-data"],
    queryFn: () => fetchJson<ExampleResponse>("/data/example.json")
  });
}
