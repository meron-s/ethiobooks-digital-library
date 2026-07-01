import { useApp } from "../context/AppContext";
import { BookOpen, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-dark-card text-dark-muted mt-auto border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand block */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="bg-gold p-2 rounded-lg text-slate-950">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="text-lg font-serif font-bold tracking-tight text-white">
                Ethio<span className="text-gold font-sans font-black">Books</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-dark-muted">
              A community-driven digital archive dedicated to preserving and providing legally compliant access to Ethiopian classics, global public domains, and educational references.
            </p>
          </div>

          {/* Licenses disclosures */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-serif font-bold uppercase tracking-wider">
              {t("license")}
            </h3>
            <div className="flex items-start gap-2 text-xs text-dark-muted leading-relaxed">
              <ShieldCheck className="h-5 w-5 text-gold shrink-0 mt-0.5" />
              <span>
                All featured assets are hosted legally under public domain licenses (such as Creative Commons, Project Gutenberg License, or Internet Archive educational reference). No copyrighted materials are housed on-site without prior written authorizations.
              </span>
            </div>
          </div>

          {/* Quick legal/citation info */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-serif font-bold uppercase tracking-wider">
              {t("statistics")}
            </h3>
            <ul className="space-y-2 text-sm text-dark-muted font-mono">
              <li>
                <span className="text-gold font-bold">100% Free</span> — Public domains are completely free of charge.
              </li>
              <li>
                <span className="text-gold font-bold">Bilingual</span> — Designed natively in both English and አማርኛ.
              </li>
              <li>
                <span className="text-gold font-bold">Open Citations</span> — Download standardized APA bibliography references instantly.
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-dark-border my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-dark-muted">
          <p>&copy; {new Date().getFullYear()} EthioBooks Digital Library. Built for legal educational preservation.</p>
          <p className="flex items-center gap-1 font-sans">
            Made with <Heart className="h-3 w-3 text-rose-500 fill-rose-500 animate-pulse" /> in Ethiopia & Global Open Access Communities.
          </p>
        </div>
      </div>
    </footer>
  );
}
