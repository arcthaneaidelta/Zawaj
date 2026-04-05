import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex flex-col">
      <header className="bg-white border-b border-black/5 py-4 sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[var(--color-primary)] font-serif font-bold text-2xl tracking-tight">
            <span className="text-[var(--color-gold)]">✧</span> Zawaj
          </div>
          <nav className="hidden md:flex items-center gap-6 font-medium text-sm">
            <Link href="/dashboard" className="hover:text-[var(--color-primary)] transition-colors">Découvrir</Link>
            <Link href="/dashboard/messages" className="hover:text-[var(--color-primary)] transition-colors">Messages</Link>
            <Link href="/dashboard/my-profile" className="hover:text-[var(--color-primary)] transition-colors">Mon Profil</Link>
          </nav>
          <div className="w-10 h-10 rounded-full bg-[var(--color-secondary)]/20 border-2 border-[var(--color-secondary)]/40 flex items-center justify-center font-bold text-[var(--color-secondary)]">
            A
          </div>
        </div>
      </header>
      <main className="flex-1 flex w-full">
        {children}
      </main>
    </div>
  );
}
