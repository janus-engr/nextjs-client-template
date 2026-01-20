"use client";

import { ReactNode, useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";

type ClientGuardProps = {
  children: ReactNode;
  fallback?: ReactNode;
};

export function ClientGuard({ children, fallback }: ClientGuardProps) {
  const { isAuthenticated } = useAuth();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return fallback ?? <p className="text-sm text-slate-500">Loading...</p>;
  }

  if (!isAuthenticated) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <h3 className="text-lg font-semibold">Client guard required</h3>
        <p className="mt-2 text-sm text-slate-600">
          Sign in from the header to access this page.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
