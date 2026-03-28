import { Link, useLocation } from "wouter";
import { Home, Clock, Bookmark, LayoutGrid, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/history", label: "History", icon: Clock },
    { href: "/favorites", label: "Favorites", icon: Bookmark },
    { href: "/topics", label: "Topics", icon: LayoutGrid },
    { href: "/about", label: "About", icon: Info },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 sm:hidden z-50 bg-[var(--surface-container-low)]/95 backdrop-blur-md border-t border-[var(--surface-container-high)]">
      <div className="flex items-center justify-around py-2 px-2">
        {navItems.map((item) => {
          const isActive =
            location === item.href ||
            (item.href !== "/" && location.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all cursor-pointer min-w-[60px]",
                  isActive ? "text-[var(--primary)]" : "text-[var(--on-surface-variant)]"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-inter text-[0.6rem] font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
