import { Link, useLocation } from "wouter";
import { Home, Clock, Bookmark, LayoutGrid, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/history", label: "History", icon: Clock },
    { href: "/favorites", label: "Favorites", icon: Bookmark },
    { href: "/topics", label: "Topic Based Words", icon: LayoutGrid },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-[240px] bg-[var(--surface-container-low)] flex-col pt-8 pb-6 hidden sm:flex z-50">
      <div className="px-8 mb-10">
        <Link href="/" className="flex flex-col gap-1 group">
          <span className="font-serif text-2xl font-bold text-primary tracking-tight leading-tight">
            Azamat<br />Dictionary
          </span>
          <span className="text-[0.65rem] font-bold tracking-[0.15em] text-muted-foreground uppercase">
            Linguistic Archive
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            location === item.href ||
            (item.href !== "/" && location.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-md transition-all cursor-pointer",
                  isActive
                    ? "bg-secondary/10 text-secondary font-semibold"
                    : "text-muted-foreground hover:bg-[var(--surface-container-highest)] hover:text-foreground"
                )}
              >
                <item.icon
                  className={cn(
                    "w-4 h-4 shrink-0",
                    isActive ? "text-secondary" : "text-muted-foreground"
                  )}
                />
                <span className="font-inter text-sm">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 pt-4 border-t border-[var(--surface-container-high)] mt-2">
        <Link href="/about">
          <div
            className={cn(
              "flex items-center gap-4 px-4 py-3 rounded-md transition-all cursor-pointer",
              location === "/about"
                ? "bg-secondary/10 text-secondary font-semibold"
                : "text-muted-foreground hover:bg-[var(--surface-container-highest)] hover:text-foreground"
            )}
          >
            <Info
              className={cn(
                "w-4 h-4 shrink-0",
                location === "/about" ? "text-secondary" : "text-muted-foreground"
              )}
            />
            <span className="font-inter text-sm">About</span>
          </div>
        </Link>
      </div>
    </aside>
  );
}
