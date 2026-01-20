import { NavLink } from "@/components/ui/nav-link";
import { routes } from "@/lib/routes";

export function AppNav() {
  return (
    <nav className="flex flex-wrap items-center gap-2">
      <NavLink href={routes.home} label="Home" />
      <NavLink href={routes.dashboard} label="Dashboard" />
      <NavLink href={routes.clientProtected} label="Client Guard" />
      <NavLink href={routes.dataFetching} label="Data Fetching" />
      <NavLink href={routes.forms} label="Forms" />
      <NavLink href={`${routes.items}/42`} label="Dynamic" />
    </nav>
  );
}
