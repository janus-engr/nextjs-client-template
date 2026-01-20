import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { StatePanel } from "@/components/sections/StatePanel";
import { routes } from "@/lib/routes";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <Badge>Next.js Client Template</Badge>
        <h1 className="text-display-lg font-semibold">Ship new projects faster</h1>
        <p className="max-w-2xl text-body-lg text-slate-600">
          A reusable App Router starter with Tailwind design tokens, Zustand, Zod validation,
          React Query, SWR, Storybook, and test-ready UI primitives.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={routes.dashboard}
            className={cn(
              "inline-flex h-11 items-center justify-center rounded-full border border-transparent bg-brand-600 px-4 text-sm font-medium text-white transition hover:bg-brand-700"
            )}
          >
            View dashboard
          </Link>
          <Link
            href={routes.dataFetching}
            className={cn(
              "inline-flex h-11 items-center justify-center rounded-full border border-border bg-surface-muted px-4 text-sm font-medium text-foreground transition hover:bg-surface"
            )}
          >
            Data fetching examples
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Template structure</CardTitle>
            <CardDescription>Pre-wired folders for UI, hooks, stores, and tests.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Components: UI primitives, layout, forms</li>
              <li>• Hooks: local storage, theme, auth</li>
              <li>• Stores: Zustand example store</li>
              <li>• Tests: Jest + RTL sample tests</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Routing examples</CardTitle>
            <CardDescription>Protected + dynamic routes ready to extend.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <p>Middleware-protected dashboard: {routes.dashboard}</p>
            <p>Client-guarded page: {routes.clientProtected}</p>
            <p>Dynamic item route: {routes.items}/[id]</p>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Shared state</h2>
        <StatePanel />
      </section>
    </div>
  );
}
