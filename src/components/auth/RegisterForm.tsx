"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User, Lock, Mail, Phone, Book } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function RegisterForm() {
  const [step, setStep] = useState(1);
  const [gender, setGender] = useState<"homme" | "femme" | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleRegister = async () => {
    setIsLoading(true);
    await fetch("/api/auth/register", { method: "POST" });
    router.push("/dashboard");
  };

  const variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="w-full max-w-md mx-auto z-10 relative">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-black/10 rounded-full z-0" />
        <motion.div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[var(--color-primary)] rounded-full z-0" 
          initial={{ width: "0%" }}
          animate={{ width: `${((step - 1) / 2) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
        {[1, 2, 3].map((num) => (
          <div 
            key={num} 
            className={cn(
              "relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300",
              step >= num ? "bg-[var(--color-primary)] text-white" : "bg-white border-2 border-black/10 text-black/30"
            )}
          >
            {num}
          </div>
        ))}
      </div>

      <Card className="overflow-hidden shadow-xl shadow-[var(--color-primary)]/5 relative">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-6"
            >
              <div className="text-center">
                <h2 className="text-2xl font-serif text-[var(--color-brown)] font-bold mb-2">Bienvenue sur Zawaj</h2>
                <p className="text-[var(--color-brown)]/60 text-sm">Pour commencer, veuillez préciser votre profil.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setGender("femme")}
                  className={cn(
                    "p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-4",
                    gender === "femme" ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5" : "border-black/5 hover:border-[var(--color-primary)]/30"
                  )}
                >
                  <div className="w-12 h-12 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)] font-serif italic text-xl">
                    F
                  </div>
                  <span className="font-medium text-[var(--color-brown)]">Femme</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGender("homme")}
                  className={cn(
                    "p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-4",
                    gender === "homme" ? "border-[var(--color-secondary)] bg-[var(--color-secondary)]/5" : "border-black/5 hover:border-[var(--color-secondary)]/30"
                  )}
                >
                  <div className="w-12 h-12 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)] font-serif italic text-xl">
                    H
                  </div>
                  <span className="font-medium text-[var(--color-brown)]">Homme</span>
                </button>
              </div>
              <Button className="w-full h-12" disabled={!gender} onClick={nextStep}>Continuer</Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-6"
            >
              <div className="text-center">
                <h2 className="text-2xl font-serif text-[var(--color-brown)] font-bold mb-2">Informations de base</h2>
                <p className="text-[var(--color-brown)]/60 text-sm">Créez vos accès sécurisés.</p>
              </div>
              
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
                  <input type="text" placeholder="Prénom ou Pseudo" className="w-full pl-10 pr-4 py-3 rounded-[var(--radius-input)] border border-black/10 focus:border-[var(--color-primary)] focus:outline-none transition-colors" />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
                  <input type="email" placeholder="Adresse e-mail" className="w-full pl-10 pr-4 py-3 rounded-[var(--radius-input)] border border-black/10 focus:border-[var(--color-primary)] focus:outline-none transition-colors" />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
                  <input type="password" placeholder="Mot de passe" className="w-full pl-10 pr-4 py-3 rounded-[var(--radius-input)] border border-black/10 focus:border-[var(--color-primary)] focus:outline-none transition-colors" />
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="ghost" onClick={prevStep} className="w-1/3">Retour</Button>
                <Button className="w-2/3 h-12 shadow-md shadow-[var(--color-primary)]/20" onClick={nextStep}>Continuer</Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-6"
            >
              <div className="text-center">
                <h2 className="text-2xl font-serif text-[var(--color-brown)] font-bold mb-2">Dernière étape</h2>
                <p className="text-[var(--color-brown)]/60 text-sm">
                  {gender === "femme" ? "Informations du Wali (Optionnel)" : "Déclaration de situation matrimoniale"}
                </p>
              </div>

              {gender === "femme" ? (
                <div className="space-y-4">
                  <div className="p-4 bg-[var(--color-primary)]/5 rounded-xl border border-[var(--color-primary)]/20 mb-4">
                    <p className="text-sm text-[var(--color-brown)]/90">Nous vous offrons la possibilité d'ajouter votre Wali (Tuteur) pour qu'il supervise vos échanges.</p>
                  </div>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
                    <input type="text" placeholder="Nom du Wali (Optionnel)" className="w-full pl-10 pr-4 py-3 rounded-[var(--radius-input)] border border-black/10 focus:border-[var(--color-primary)] focus:outline-none transition-colors" />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
                    <input type="tel" placeholder="Numéro du Wali (Optionnel)" className="w-full pl-10 pr-4 py-3 rounded-[var(--radius-input)] border border-black/10 focus:border-[var(--color-primary)] focus:outline-none transition-colors" />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-[var(--color-secondary)]/10 rounded-xl border border-[var(--color-secondary)]/20 mb-4">
                    <p className="text-sm text-[var(--color-brown)]/90 font-medium">Vous devez déclarer votre situation matrimoniale actuelle et jurer sur l'honneur.</p>
                  </div>
                  <div className="relative">
                    <Book className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
                    <select className="w-full pl-10 pr-4 py-3 rounded-[var(--radius-input)] border border-black/10 focus:border-[var(--color-primary)] focus:outline-none transition-colors appearance-none bg-white">
                      <option value="">Sélectionnez votre situation</option>
                      <option value="celibataire">Jamais marié(e)</option>
                      <option value="divorce">Divorcé(e)</option>
                      <option value="veuf">Veuf(ve)</option>
                    </select>
                  </div>
                  <label className="flex items-start gap-3 p-3 border border-black/5 rounded-xl cursor-pointer hover:bg-black/5 transition-colors">
                    <input type="checkbox" className="mt-1 w-4 h-4 accent-[var(--color-primary)]" />
                    <span className="text-sm text-[var(--color-brown)]/80">Je certifie sur l'honneur l'exactitude de ces informations. Toute fausse déclaration entraînera la suppression de mon compte.</span>
                  </label>
                </div>
              )}

              <div className="flex gap-4 pt-2">
                <Button variant="ghost" onClick={prevStep} className="w-1/3">Retour</Button>
                <Button className="w-2/3 h-12 shadow-md shadow-[var(--color-primary)]/20" onClick={handleRegister} disabled={isLoading}>
                  {isLoading ? "Création..." : "Terminer"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
