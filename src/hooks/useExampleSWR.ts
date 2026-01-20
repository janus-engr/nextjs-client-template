"use client";

import useSWR from "swr";
import { fetchJson } from "@/lib/fetcher";

type ExampleResponse = {
  items: { id: number; name: string }[];
};

export function useExampleSWR() {
  const { data, error, isLoading } = useSWR<ExampleResponse>(
    "/data/example.json",
    fetchJson
  );

  return { data, error, isLoading };
}
