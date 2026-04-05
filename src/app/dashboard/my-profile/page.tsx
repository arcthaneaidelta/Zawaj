import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, ShieldCheck, Mail, Edit3, Image } from "lucide-react";

export default function MyProfilePage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl w-full">
      <div className="mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[var(--color-brown)] mb-2">Mon Profil</h1>
          <p className="text-[var(--color-brown)]/60">Gérez vos informations, votre confidentialité et vos critères.</p>
        </div>
        <Button variant="outline" className="gap-2 shadow-sm border-[var(--color-brown)]/10 text-[var(--color-brown)] hover:text-[var(--color-primary)]">
          <Settings size={16} /> Paramètres
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <Card className="flex flex-col items-center p-8 text-center border shadow-sm">
            <div className="w-32 h-32 rounded-full border-4 border-transparent ring-2 ring-[var(--color-secondary)]/20 bg-[var(--color-secondary)]/10 flex items-center justify-center text-4xl text-[var(--color-secondary)] font-serif italic shadow-xl mb-6 relative group overflow-hidden">
              A
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <Image className="text-white" size={24} />
              </div>
            </div>
            <h2 className="text-xl font-bold font-serif text-[var(--color-brown)]">Admin</h2>
            <p className="text-sm text-[var(--color-brown)]/60 flex items-center gap-2 mt-2 justify-center bg-black/5 px-3 py-1 rounded-full">
              <Mail size={14} /> admin@demo.com
            </p>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-primary)]/10 border-[var(--color-primary)]/20 shadow-sm relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-[var(--color-primary)]/10">
              <ShieldCheck size={80} />
            </div>
            <h3 className="font-bold text-[var(--color-brown)] flex items-center gap-2 mb-3 font-serif text-lg relative z-10">
              <ShieldCheck className="text-[var(--color-primary)]" size={20} /> Profil Vérifié
            </h3>
            <p className="text-sm text-[var(--color-brown)]/80 relative z-10 leading-relaxed">
              Votre identité a été validée d'un point de vue éthique par notre équipe. Vous bénéficiez d'une visibilité optimale et du badge de confiance.
            </p>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card className="p-6 shadow-sm border border-black/5">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold font-serif text-[var(--color-brown)] flex items-center gap-2">Informations Générales</h2>
              <Button variant="ghost" size="sm" className="gap-2 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10">
                <Edit3 size={16} /> Modifier
              </Button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-3 pb-4 border-b border-black/5">
                <span className="font-medium text-[var(--color-brown)]/60 col-span-1">Âge</span>
                <span className="text-[var(--color-brown)] col-span-2 font-medium">30 ans</span>
              </div>
              <div className="grid grid-cols-3 pb-4 border-b border-black/5">
                <span className="font-medium text-[var(--color-brown)]/60 col-span-1">Localisation</span>
                <span className="text-[var(--color-brown)] col-span-2 font-medium">Paris, France</span>
              </div>
              <div className="grid grid-cols-3 pb-4 border-b border-black/5">
                <span className="font-medium text-[var(--color-brown)]/60 col-span-1">Situation</span>
                <span className="text-[var(--color-brown)] col-span-2 font-medium">Célibataire</span>
              </div>
              <div className="grid grid-cols-3 pb-4 border-b border-black/5">
                <span className="font-medium text-[var(--color-brown)]/60 col-span-1">Pratique</span>
                <span className="text-[var(--color-brown)] col-span-2 font-medium">Pratiquant(e)</span>
              </div>
              <div className="grid grid-cols-1 pt-2">
                 <span className="font-medium text-[var(--color-brown)]/60 mb-2 block">Critères de recherche / Bio</span>
                 <span className="text-[var(--color-brown)] block font-medium leading-relaxed bg-[var(--color-cream)] p-4 rounded-xl text-sm border border-black/5">
                   Je cherche une relation sérieuse dans le pur respect des valeurs musulmanes. Mon but est de trouver une personne respectueuse, stable, engagée dans la religion et prête à fonder un foyer insha'Allah.
                 </span>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-sm border border-black/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold font-serif text-[var(--color-brown)] mb-2">Statut Wali-Connect</h2>
              <p className="text-[var(--color-brown)]/60 text-sm">Contrôlez l'accès de votre tuteur à vos échanges actuels.</p>
            </div>
            <Button variant="outline" className="border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white shrink-0">
              Gérer l'accès
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
