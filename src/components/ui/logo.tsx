import { cn } from "@/lib/utils";

type LogoProps = {
  name?: string;
  className?: string;
};

export function Logo({ name = "Template", className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
        T
      </span>
      <div className="flex flex-col leading-none">
        <span className="text-sm font-semibold text-foreground">{name}</span>
        <span className="text-xs text-slate-500">Next.js Client</span>
      </div>
    </div>
  );
}
