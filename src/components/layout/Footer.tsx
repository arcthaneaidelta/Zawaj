export function Footer() {
  return (
    <footer className="bg-[var(--color-brown)] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 font-serif font-bold text-2xl tracking-tight mb-4">
              <span className="text-[var(--color-gold)]">✧</span> Zawaj
            </div>
            <p className="text-white/70 max-w-sm">
              La plateforme matrimoniale de référence pour la communauté musulmane francophone.
              Rencontrez votre moitié dans le respect des valeurs de l'Islam.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-serif text-[var(--color-gold)]">Liens Utiles</h4>
            <ul className="space-y-2 text-white/80">
              <li><a href="#" className="hover:text-white transition-colors">Accueil</a></li>
              <li><a href="#concept" className="hover:text-white transition-colors">Notre Concept</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-serif text-[var(--color-gold)]">Légal</h4>
            <ul className="space-y-2 text-white/80">
              <li><a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-white/50 text-sm gap-4">
          <p>© {new Date().getFullYear()} Zawaj. Tous droits réservés.</p>
          <div className="flex gap-4">
            <span className="cursor-pointer hover:text-white">Instagram</span>
            <span className="cursor-pointer hover:text-white">Twitter</span>
            <span className="cursor-pointer hover:text-white">LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
