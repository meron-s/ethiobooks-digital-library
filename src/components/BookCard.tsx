import { Link } from "react-router-dom";
import { Book, useApp } from "../context/AppContext";
import { Star, Award, BookOpen } from "lucide-react";
import { motion } from "motion/react";

export default function BookCard({ book }: { book: Book; key?: any }) {
  const { language } = useApp();

  // Language specific title and description
  const bookTitle = language === "am" ? book.titleAm : book.title;
  const authorName = language === "am" ? (book.author === "Haddis Alemayehu" ? "ሀዲስ አለማየሁ" : book.author === "Tsegaye Gabre-Medhin" ? "ጸጋዬ ገብረ መድኅን" : book.author) : book.author;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="bg-dark-card rounded-2xl overflow-hidden border border-dark-border hover:shadow-2xl hover:shadow-black/50 flex flex-col h-full group"
    >
      {/* Cover Image container */}
      <div className="relative aspect-[3/4] bg-dark-bg overflow-hidden shrink-0">
        <img
          src={book.coverImage}
          alt={book.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
          onError={(e) => {
            // Fallback if unsplash or external url fails to load
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400";
          }}
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#0a0a0b]/90 text-gold border border-gold-border backdrop-blur-md">
            {book.category}
          </span>
          {book.language === "bilingual" && (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-gold text-slate-950 backdrop-blur-md flex items-center gap-1">
              <Award className="h-3 w-3" />
              Bilingual
            </span>
          )}
        </div>

        {/* View Details Floating Button */}
        <div className="absolute inset-0 bg-[#0a0a0b]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <Link
            to={`/book/${book.id}`}
            className="px-4 py-2 rounded-xl bg-gold text-slate-950 text-xs font-bold shadow-lg shadow-black/40 hover:scale-105 hover:bg-gold-hover transition-transform flex items-center gap-1.5"
          >
            <BookOpen className="h-4 w-4 text-slate-950" />
            <span>View details</span>
          </Link>
        </div>
      </div>

      {/* Book Metadata details */}
      <div className="p-4 flex flex-col grow justify-between bg-dark-card/50">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex items-center text-gold">
              <Star className="h-3.5 w-3.5 fill-gold" />
            </div>
            <span className="text-xs font-semibold text-dark-text">
              {book.rating || "5.0"}
            </span>
            <span className="text-[10px] text-dark-muted">
              ({book.reviewCount || 0})
            </span>
          </div>

          {/* Book Title */}
          <Link to={`/book/${book.id}`}>
            <h4 className="font-serif font-bold text-white line-clamp-2 hover:text-gold transition-colors text-base mb-1 tracking-tight leading-tight">
              {bookTitle}
            </h4>
          </Link>

          {/* Author */}
          <p className="text-xs font-medium text-dark-muted mb-3">
            {authorName}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-dark-border">
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
            book.availability === "available"
              ? "bg-gold-light text-gold border border-gold-border"
              : "bg-amber-500/10 text-amber-500"
          }`}>
            {book.availability === "available" ? "Free Read" : "Book Link"}
          </span>

          <span className="text-[10px] font-mono text-dark-muted">
            {book.pages} pgs
          </span>
        </div>
      </div>
    </motion.div>
  );
}
