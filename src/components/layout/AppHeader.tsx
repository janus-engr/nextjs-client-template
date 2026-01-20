import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { AppNav } from "@/components/layout/AppNav";
import { AuthControls } from "@/components/auth/AuthControls";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <ThemeToggle />
        </div>
        <AppNav />
        <AuthControls />
      </div>
    </header>
  );
}
