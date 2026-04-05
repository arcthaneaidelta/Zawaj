import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { Testimonials } from "@/components/home/Testimonials";
import { WavyDivider } from "@/components/ui/wavy-divider";
import { Card } from "@/components/ui/card";
import { Heart, ShieldCheck, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-cream)] flex flex-col">
      <Navbar />
      
      <Hero />
      
      <div className="w-full bg-[var(--color-cream)] -mt-[1px]">
        <WavyDivider fill="white" />
      </div>

      {/* Concept Section */}
      <section id="concept" className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-serif font-bold text-[var(--color-brown)] mb-6">Notre Concept</h2>
            <p className="text-lg text-[var(--color-brown)]/80">
              Zawaj est fondé sur l'éthique musulmane. Nous créons un environnement sain, respectueux et orienté vers un but unique : le mariage (Nikah).
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-20 h-20 bg-[var(--color-primary)]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[var(--color-primary)] group-hover:scale-110 transition-transform">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[var(--color-brown)] mb-3">Sérieux & Rigueur</h3>
              <p className="text-[var(--color-brown)]/70 leading-relaxed">Des profils soigneusement modérés pour garantir une expérience de haute qualité, sans perte de temps.</p>
            </Card>
            <Card className="text-center hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-20 h-20 bg-[var(--color-secondary)]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[var(--color-secondary)] group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[var(--color-brown)] mb-3">Sécurité Absolue</h3>
              <p className="text-[var(--color-brown)]/70 leading-relaxed">Vos données et vos échanges restent privés, sous une sécurité rigoureuse et une conformité stricte.</p>
            </Card>
            <Card className="text-center hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-20 h-20 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[var(--color-gold)] group-hover:scale-110 transition-transform">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[var(--color-brown)] mb-3">Option Wali-Connect</h3>
              <p className="text-[var(--color-brown)]/70 leading-relaxed">Possibilité d'inclure votre tuteur légal dans les échanges pour plus de transparence et de barakah.</p>
            </Card>
          </div>
        </div>
      </section>

      <div className="w-full bg-white -mb-[1px]">
        <WavyDivider fill="var(--color-cream)" />
      </div>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-[var(--color-cream)] relative z-10 text-center">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-serif font-bold text-[var(--color-brown)] mb-6">Ils ont trouvé leur moitié</h2>
          </div>
          <Testimonials />
        </div>
      </section>

      <div className="w-full bg-[var(--color-cream)] -mb-[1px]">
        <WavyDivider fill="white" />
      </div>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-serif font-bold text-[var(--color-brown)] mb-6">Questions Fréquentes</h2>
            <p className="text-lg text-[var(--color-brown)]/80">
              Tout ce que vous devez savoir avant de commencer votre recherche de manière sereine.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>

      <Footer />
    </main>
  );
}
