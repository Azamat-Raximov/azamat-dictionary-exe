import { Link } from "wouter";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--surface)]/80 backdrop-blur-md sm:hidden">
      <div className="h-16 flex items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <img src="/logo.png" alt="Azamat Dictionary" className="h-10 w-auto" />
          <span className="font-serif text-2xl font-bold text-primary">Azamat Dictionary</span>
        </Link>
      </div>
    </header>
  );
}
