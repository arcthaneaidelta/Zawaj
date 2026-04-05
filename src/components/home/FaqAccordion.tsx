"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { question: "Comment fonctionne la vérification des profils ?", answer: "Chaque profil est méticuleusement vérifié manuellement par notre équipe modératrice pour garantir l'authenticité et le sérieux de nos membres, assurant ainsi un environnement sûr." },
  { question: "La plateforme est-elle vraiment sécurisée ?", answer: "Absolument. Nous utilisons un cryptage de bout en bout pour vos messages. Vos données personnelles ne sont jamais partagées." },
  { question: "Puis-je inclure mon Wali dans les échanges ?", answer: "Oui, notre plateforme propose un système exclusif 'Wali-Connect' vous permettant d'inviter votre tuteur à superviser les échanges de manière fluide et discrète." },
  { question: "Est-ce une application de rencontre (dating) ?", answer: "Non. Zawaj est une plateforme matrimoniale sérieuse, conçue exclusivement pour les musulmans souhaitant s'engager dans le mariage (Nikah) avec une intention pure." }
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border border-black/5 rounded-[var(--radius-card)] bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
          >
            <span className="font-serif font-medium text-lg text-[var(--color-brown)] pr-4">{faq.question}</span>
            <motion.div
              animate={{ rotate: openIndex === index ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex-shrink-0"
            >
              <ChevronDown className="text-[var(--color-primary)] w-6 h-6" />
            </motion.div>
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <div className="px-6 pb-6 text-[var(--color-brown)]/70 text-base leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
