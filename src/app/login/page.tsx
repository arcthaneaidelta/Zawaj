import { LoginForm } from "@/components/auth/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] relative overflow-hidden">
      <div className="absolute top-[10%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-[var(--color-primary)] opacity-[0.04] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-[var(--color-secondary)] opacity-[0.05] blur-[80px] pointer-events-none" />
      
      <header className="p-6 relative z-10 w-full container mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-[var(--color-primary)] font-serif font-bold text-2xl tracking-tight transition-transform hover:scale-105">
          <span className="text-[var(--color-gold)]">✧</span> Zawaj
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <LoginForm />
      </main>
    </div>
  );
}
