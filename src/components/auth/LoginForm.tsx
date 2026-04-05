"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success) {
        router.push("/dashboard");
      } else {
        setError("Identifiants incorrects.");
      }
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto p-8 shadow-xl shadow-[var(--color-primary)]/5 relative">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-serif text-[var(--color-brown)] font-bold mb-2">Bon retour</h2>
        <p className="text-[var(--color-brown)]/60 text-sm">Connectez-vous pour continuer votre recherche.</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <div className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Adresse e-mail" 
              className="w-full pl-10 pr-4 py-3 rounded-[var(--radius-input)] border border-black/10 focus:border-[var(--color-primary)] focus:outline-none transition-colors" 
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe" 
              className="w-full pl-10 pr-4 py-3 rounded-[var(--radius-input)] border border-black/10 focus:border-[var(--color-primary)] focus:outline-none transition-colors" 
              required
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-500 font-medium text-center">{error}</p>}

        <Button type="submit" disabled={isLoading} className="w-full h-12 shadow-md shadow-[var(--color-primary)]/20">
          {isLoading ? "Connexion..." : "Se connecter"}
        </Button>
      </form>
    </Card>
  );
}
