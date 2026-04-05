"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[var(--color-cream)]">
      {/* Refined subtle background without muddying text */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex justify-center items-center">
        <div className="w-[800px] h-[800px] rounded-full bg-[var(--color-primary)] opacity-[0.03] blur-[120px] absolute translate-x-1/4 -translate-y-1/4" />
        <div className="w-[600px] h-[600px] rounded-full bg-[var(--color-secondary)] opacity-[0.04] blur-[100px] absolute -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8 pt-10"
        >
          {/* Subtle highlight badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[var(--color-gold)]/20 bg-white/60 backdrop-blur-md text-sm text-[var(--color-brown)] font-medium mx-auto shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-gold)] animate-pulse" />
            La référence matrimoniale avec Wali-Connect
          </motion.div>

          {/* Refined Typography */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-[var(--color-brown)] font-semibold tracking-tight leading-[1.15]">
            Rencontrez l'amour <br className="hidden md:block" />
            <span className="text-[var(--color-primary)] italic font-light opacity-90 block mt-2 text-4xl md:text-5xl lg:text-6xl">dans la noblesse de vos valeurs</span>
          </h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg md:text-xl text-[var(--color-brown)]/70 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Une plateforme matrimoniale premium et confidentielle, conçue spécifiquement pour unifier les cœurs au sein de la communauté francophone avec bienveillance et sérieux. 
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
          >
            <Button href="/register" size="lg" className="w-full sm:w-auto text-lg shadow-xl shadow-[var(--color-primary)]/20 px-8 h-14 rounded-full flex items-center gap-2 group">
              Commencer l'expérience
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button href="#concept" size="lg" variant="outline" className="w-full sm:w-auto text-lg bg-white/70 backdrop-blur-sm px-8 h-14 rounded-full border-[var(--color-brown)]/10 text-[var(--color-brown)] hover:bg-white hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/30">
              Découvrir l'approche
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
