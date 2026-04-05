"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  { quote: "Après 2 ans de recherche via d'autres moyens, j'ai trouvé mon mari sur Zawaj en 3 mois. La présence du Wali dès le début a été déterminante pour nous.", author: "Amina & Karim" },
  { quote: "Une plateforme qui respecte vraiment nos valeurs religieuses. Le sérieux des profils est incomparable.", author: "Youssef" },
  { quote: "Le fait que les modérateurs vérifient chaque profil instaure une vraie confiance. Je recommande à 100%.", author: "Sofia" }
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[250px] md:h-[200px] w-full max-w-4xl mx-auto flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute w-full px-4 flex flex-col items-center"
        >
          <div className="text-[var(--color-gold)] font-serif text-6xl mb-4 leading-none">"</div>
          <p className="text-xl md:text-2xl font-serif text-[var(--color-brown)] italic mb-6">
            {testimonials[index].quote}
          </p>
          <p className="text-[var(--color-primary)] font-medium font-sans">
            — {testimonials[index].author}
          </p>
        </motion.div>
      </AnimatePresence>
      <div className="absolute -bottom-8 flex gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === index ? "bg-[var(--color-primary)] w-6" : "bg-[var(--color-primary)]/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
