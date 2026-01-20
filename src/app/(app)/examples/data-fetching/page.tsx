"use client";

import { useExampleQuery } from "@/hooks/useExampleQuery";
import { useExampleSWR } from "@/hooks/useExampleSWR";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ExampleItem = { id: number; name: string };

export default function DataFetchingPage() {
  const queryResult = useExampleQuery();
  const swrResult = useExampleSWR();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Data fetching</h1>
        <p className="text-sm text-slate-500">
          React Query is the default example; SWR is included for optional usage.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>React Query</CardTitle>
            <CardDescription>Client-side caching with @tanstack/react-query.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            {queryResult.isLoading && <p>Loading...</p>}
            {queryResult.isError && <p>Could not load data.</p>}
            {queryResult.data && (
              <ul className="space-y-1">
                {queryResult.data.items.map((item: ExampleItem) => (
                  <li key={item.id}>• {item.name}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SWR</CardTitle>
            <CardDescription>Optional hook for lightweight fetch needs.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            {swrResult.isLoading && <p>Loading...</p>}
            {swrResult.error && <p>Could not load data.</p>}
            {swrResult.data && (
              <ul className="space-y-1">
                {swrResult.data.items.map((item: ExampleItem) => (
                  <li key={item.id}>• {item.name}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
