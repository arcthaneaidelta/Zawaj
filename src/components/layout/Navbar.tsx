"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-black/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-[var(--color-primary)] font-serif font-bold text-2xl tracking-tight transition-transform hover:scale-105">
          <span className="text-[var(--color-gold)]">✧</span> Zawaj
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <a href="/#concept" className="hover:text-[var(--color-primary)] transition-colors">Notre Concept</a>
          <a href="/#process" className="hover:text-[var(--color-primary)] transition-colors">Processus</a>
          <a href="/#faq" className="hover:text-[var(--color-primary)] transition-colors">FAQ</a>
          <Button href="/login" variant="ghost" size="sm">Connexion</Button>
          <Button href="/register" variant="primary" size="sm">Inscription</Button>
        </nav>

        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-black/5 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4 shadow-xl">
              <a href="/#concept" className="p-2 border-b border-black/5" onClick={() => setMobileOpen(false)}>Notre Concept</a>
              <a href="/#process" className="p-2 border-b border-black/5" onClick={() => setMobileOpen(false)}>Processus</a>
              <a href="/#faq" className="p-2 border-b border-black/5" onClick={() => setMobileOpen(false)}>FAQ</a>
              <div className="flex flex-col gap-3 pt-4">
                <Button href="/login" onClick={() => setMobileOpen(false)} variant="outline" className="w-full">Connexion</Button>
                <Button href="/register" onClick={() => setMobileOpen(false)} variant="primary" className="w-full shadow-md shadow-[var(--color-primary)]/20">Inscription</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
