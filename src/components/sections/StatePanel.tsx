"use client";

import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/useAppStore";

export function StatePanel() {
  const { sidebarOpen, toggleSidebar } = useAppStore();

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-muted px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-foreground">Zustand State</p>
        <p className="text-xs text-slate-500">
          Sidebar is {sidebarOpen ? "open" : "closed"}.
        </p>
      </div>
      <Button size="sm" variant="secondary" onClick={toggleSidebar}>
        Toggle
      </Button>
    </div>
  );
}
