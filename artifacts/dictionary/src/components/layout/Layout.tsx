import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--surface)] flex">
      <Sidebar />
      <div className="flex-1 flex flex-col sm:pl-[240px] w-full min-h-screen relative">
        <Header />
        <main className="flex-1 flex flex-col pb-20 sm:pb-0">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
