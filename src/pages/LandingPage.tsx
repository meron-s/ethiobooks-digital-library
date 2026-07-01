import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import BookCard from "../components/BookCard";
import { Search, ChevronRight, BarChart2, Star, BookOpen, Layers, Award } from "lucide-react";
import { motion } from "motion/react";

export default function LandingPage() {
  const { t, books, categories } = useApp();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/browse?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  // Extract featured, popular and latest selections
  const featuredBooks = books.filter(b => b.rating >= 4.8).slice(0, 4);
  const latestBooks = [...books].sort((a, b) => b.publicationYear - a.publicationYear).slice(0, 4);
  const popularBooks = [...books].sort((a, b) => b.views - a.views).slice(0, 4);

  // Platform counters
  const totalBookCount = books.length;
  const totalViewsCount = books.reduce((sum, b) => sum + b.views, 0);

  return (
    <div className="flex flex-col gap-16 pb-16 bg-dark-bg text-dark-text">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#0a0a0b] py-24 px-4 sm:px-6 lg:px-8 border-b border-dark-border">
        {/* Ambient Gold Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,106,0.12),transparent_50%)]" />
        <div className="absolute -bottom-16 -left-16 w-96 h-96 bg-gold/5 blur-[120px] rounded-full" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-bold tracking-tight leading-tight text-white"
          >
            {t("heroTitle")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base md:text-lg text-dark-muted leading-relaxed max-w-2xl mx-auto font-light"
          >
            {t("heroSubtitle")}
          </motion.p>

          {/* Large Hero Search Box */}
          <motion.form
            onSubmit={handleSearchSubmit}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center bg-[#16181d] p-1.5 rounded-2xl shadow-2xl shadow-black/80 max-w-xl mx-auto border border-dark-border"
          >
            <div className="flex items-center gap-2 grow px-3 text-dark-muted">
              <Search className="h-5 w-5 text-gold shrink-0" />
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full bg-transparent border-none py-2 text-white placeholder-dark-muted focus:outline-none focus:ring-0 text-sm md:text-base font-medium"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gold hover:bg-gold-hover text-slate-950 font-bold text-sm transition-all shadow-md shadow-gold/10 active:scale-95"
            >
              {t("getStarted")}
            </button>
          </motion.form>
        </div>
      </section>

      {/* 2. Popular Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-white">
              {t("popularCategories")}
            </h2>
            <p className="text-dark-muted text-sm">
              Filter literature by themes and genres
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="relative"
            >
              <Link
                to={`/browse?category=${cat.id}`}
                className="flex flex-col items-center justify-center p-6 rounded-2xl bg-dark-card border border-dark-border hover:bg-gold-light hover:border-gold/30 transition-all text-center group"
              >
                <div className="p-3.5 bg-gold-light rounded-xl text-gold border border-gold-border group-hover:scale-110 transition-transform mb-3 shadow-sm">
                  <Layers className="h-5 w-5" />
                </div>
                <span className="text-sm font-bold text-dark-text group-hover:text-gold transition-colors block">
                  {t("language") === "am" ? cat.nameAm : cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Featured Books (Highest Rated) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
        <div className="flex justify-between items-end border-b border-dark-border pb-3">
          <div>
            <h2 className="text-2xl font-serif font-bold tracking-tight text-white flex items-center gap-2">
              <Star className="h-5 w-5 text-gold fill-gold" />
              {t("featuredBooks")}
            </h2>
            <p className="text-dark-muted text-sm">
              Highest-rated masterpieces recommended by our readers
            </p>
          </div>
          <Link
            to="/browse?sort=highest-rated"
            className="text-sm font-semibold text-gold flex items-center gap-1 hover:underline"
          >
            <span>See all</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* 4. Reading Goal Interactive Promo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl bg-[#16181d] text-white p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border border-dark-border">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 blur-[80px] rounded-full" />
          
          <div className="space-y-4 max-w-xl text-center md:text-left relative z-10">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold-light text-gold border border-gold-border inline-block uppercase tracking-wider">
              {t("readingGoal")}
            </span>
            <h2 className="text-3xl font-serif font-bold tracking-tight leading-none text-white">
              Set Your Yearly Reading Targets
            </h2>
            <p className="text-dark-muted text-sm leading-relaxed font-light">
              Create an annual target to challenge yourself, bookmark interesting pages, save highlights, write detailed reviews, and build a healthy reading streak.
            </p>
          </div>

          <div className="shrink-0 relative z-10">
            <Link
              to="/profile"
              className="px-6 py-3.5 bg-gold hover:bg-gold-hover text-slate-950 font-bold rounded-2xl shadow-xl shadow-gold/10 hover:scale-105 transition-all inline-flex items-center gap-2 text-sm"
            >
              <BookOpen className="h-4 w-4" />
              <span>Configure Your Goals</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Latest Arrivals & Popular Sections (Grid Side-by-Side) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Latest Arrivals */}
          <div className="space-y-6">
            <div className="flex justify-between items-end border-b border-dark-border pb-3">
              <h3 className="text-xl font-serif font-bold text-white">
                {t("latestArrivals")}
              </h3>
              <Link
                to="/browse?sort=latest"
                className="text-xs font-semibold text-gold hover:underline flex items-center"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {latestBooks.slice(0, 2).map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>

          {/* Popular Right Now */}
          <div className="space-y-6">
            <div className="flex justify-between items-end border-b border-dark-border pb-3">
              <h3 className="text-xl font-serif font-bold text-white">
                {t("popularRightNow")}
              </h3>
              <Link
                to="/browse?sort=most-popular"
                className="text-xs font-semibold text-gold hover:underline flex items-center"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {popularBooks.slice(0, 2).map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Legal Domain Statistics Indicator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center py-8">
        <div className="bg-[#16181d]/50 p-8 rounded-3xl border border-dark-border max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 backdrop-blur-md">
          <div className="flex flex-col items-center justify-center space-y-1">
            <Award className="h-6 w-6 text-gold" />
            <span className="text-2xl font-serif font-bold text-white">
              {totalBookCount}
            </span>
            <span className="text-xs text-dark-muted font-medium">
              Legally Housed Books
            </span>
          </div>

          <div className="flex flex-col items-center justify-center space-y-1 sm:border-x sm:border-dark-border">
            <BarChart2 className="h-6 w-6 text-gold" />
            <span className="text-2xl font-serif font-bold text-white">
              {totalViewsCount}
            </span>
            <span className="text-xs text-dark-muted font-medium">
              Metadata & Read Views
            </span>
          </div>

          <div className="flex flex-col items-center justify-center space-y-1">
            <BookOpen className="h-6 w-6 text-gold" />
            <span className="text-2xl font-serif font-bold text-white">
              100%
            </span>
            <span className="text-xs text-dark-muted font-medium">
              Gutenberg / Open Source License
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
