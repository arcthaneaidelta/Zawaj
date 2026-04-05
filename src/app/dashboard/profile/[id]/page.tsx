import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Lock, MapPin, ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl w-full">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-[var(--color-brown)]/60 hover:text-[var(--color-primary)] mb-8 transition-colors">
        <ArrowLeft size={16} /> Retour aux recommandations
      </Link>
      
      <Card className="overflow-hidden p-0 border-0 shadow-lg shadow-black/5">
        <div className="h-64 bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-secondary)]/30 relative flex items-center justify-center">
          <div className="z-10 w-32 h-32 rounded-full border-4 border-white bg-white/80 flex items-center justify-center text-5xl text-[var(--color-primary)] font-serif italic shadow-xl">
            ?
          </div>
          <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold text-[var(--color-brown)] shadow-sm flex items-center gap-2">
            <Lock size={14} /> Photo protégée (Accès Wali)
          </div>
        </div>
        <div className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-[var(--color-brown)] font-serif">Profil #{resolvedParams.id}</h1>
              <p className="text-lg text-[var(--color-brown)]/60 flex items-center gap-2 mt-1">
                <MapPin size={16} /> En attente de déblocage
              </p>
            </div>
            <Button className="gap-2 shadow-md">
              <Heart size={18} /> Demander un contact
            </Button>
          </div>
          
          <div className="space-y-6">
            <div className="p-6 bg-[var(--color-cream)] rounded-2xl">
              <h3 className="font-serif font-bold text-xl text-[var(--color-brown)] mb-4">À propos</h3>
              <p className="text-[var(--color-brown)]/80 leading-relaxed text-sm md:text-base">
                Ce profil est actuellement masqué. Si vous êtes intéressé(e), vous pouvez demander une mise en relation détaillée. Si la demande est acceptée, le Wali pourra superviser votre première conversation pour plus de transparence et de barakah insha'Allah.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
