"use client";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Info, Lock } from "lucide-react";
import Link from "next/link";

const mockProfiles = [
  { id: 1, name: "Karim", age: 29, location: "Paris, France", profession: "Ingénieur", deen: "Pratiquant", image: "K" },
  { id: 2, name: "Youssef", age: 32, location: "Lyon, France", profession: "Médecin", deen: "Pratiquant", image: "Y" },
  { id: 3, name: "Amine", age: 27, location: "Bruxelles, Belgique", profession: "Entrepreneur", deen: "Pratiquant modéré", image: "A" }
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-[var(--color-brown)] mb-2">Profils recommandés</h1>
        <p className="text-[var(--color-brown)]/60">Sélectionnés avec soin selon vos critères de compatibilité éthique et religieuse.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockProfiles.map((profile, i) => (
          <motion.div
            key={profile.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="overflow-hidden p-0 border-0 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-[var(--color-primary)]/10 transition-shadow">
              <div className="aspect-[4/5] bg-gradient-to-br from-[var(--color-cream)] to-[var(--color-secondary)]/20 relative flex items-center justify-center">
                {/* Simulated blurred/protected photo */}
                <div className="w-full h-full bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-secondary)]/20 backdrop-blur-3xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 backdrop-blur-2xl bg-white/30" />
                  <div className="z-10 w-24 h-24 rounded-full border-4 border-white/50 bg-white/80 flex items-center justify-center text-4xl text-[var(--color-primary)] font-serif italic shadow-xl">
                    {profile.image}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[var(--color-brown)] shadow-sm flex items-center gap-1">
                    <Lock size={12} /> Photo masquée
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--color-brown)]">{profile.name}, {profile.age}</h3>
                    <p className="text-sm text-[var(--color-brown)]/60">{profile.location}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)] cursor-pointer hover:bg-[var(--color-primary)]/20 transition-colors">
                    <Heart size={16} />
                  </div>
                </div>
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-[var(--color-brown)]/80">
                    <span className="font-semibold w-24">Profession :</span> {profile.profession}
                  </div>
                  <div className="flex items-center gap-2 text-[var(--color-brown)]/80">
                    <span className="font-semibold w-24">Pratique :</span> {profile.deen}
                  </div>
                </div>
                <Button href={`/dashboard/profile/${profile.id}`} className="w-full shadow-sm">Voir le profil complet</Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 p-6 bg-[var(--color-gold)]/10 rounded-2xl flex items-start gap-4 border border-[var(--color-gold)]/30">
        <Info className="text-[var(--color-gold)] flex-shrink-0" />
        <div>
          <h4 className="font-bold text-[var(--color-brown)] font-serif">Processus de Modération & Wali-Connect</h4>
          <p className="text-[var(--color-brown)]/70 text-sm mt-1">Vos messages sont traités dans un environnement sécurisé et soumis à un encadrement strict. Le Wali peut être invité à rejoindre la conversation à tout moment via la messagerie pour une totale transparence, garantissant une approche halâl sereine.</p>
        </div>
      </div>
    </div>
  );
}
