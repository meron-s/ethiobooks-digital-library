import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import BookCard from "../components/BookCard";
import { Search, SlidersHorizontal, ArrowUpDown, X, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function BrowsePage() {
  const { t, books, categories, fetchBooks, loadingBooks } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter states loaded from search URL parameters
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [language, setLanguage] = useState(searchParams.get("language") || "all");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [sort, setSort] = useState(searchParams.get("sort") || "most-popular");
  const [selectedTag, setSelectedTag] = useState(searchParams.get("tag") || "");

  // Fetch filtered books when states change
  useEffect(() => {
    fetchBooks({
      search,
      language,
      category,
      sort,
      tag: selectedTag
    });

    // Sync state back to URL parameters
    const params: any = {};
    if (search) params.search = search;
    if (language !== "all") params.language = language;
    if (category !== "all") params.category = category;
    if (sort !== "most-popular") params.sort = sort;
    if (selectedTag) params.tag = selectedTag;
    setSearchParams(params);
  }, [search, language, category, sort, selectedTag]);

  // Handle clearing all filters
  const handleClearFilters = () => {
    setSearch("");
    setLanguage("all");
    setCategory("all");
    setSort("most-popular");
    setSelectedTag("");
    setSearchParams({});
  };

  // Predefined popular search tags
  const tagsList = ["Classic", "Romance", "History", "Heritage", "Poetry", "Philosophy", "British", "Drama"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-dark-bg text-dark-text">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold text-white tracking-tight">
          {t("browse")}
        </h1>
        <p className="text-sm text-dark-muted">
          Discover hundreds of public domain and educational books legally available to read online.
        </p>
      </div>

      {/* Filter Toolbar Card */}
      <div className="p-6 bg-dark-card rounded-2xl border border-dark-border space-y-6 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* 1. Full-text search */}
          <div className="lg:col-span-2 relative">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-dark-muted" />
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-dark-border bg-[#16181d] text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-medium transition-all"
            />
          </div>

          {/* 2. Language dropdown */}
          <div className="relative">
            <SlidersHorizontal className="absolute left-3.5 top-3.5 h-4 w-4 text-dark-muted" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-dark-border bg-[#16181d] text-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-semibold transition-all appearance-none cursor-pointer"
            >
              <option value="all" className="bg-[#16181d]">{t("language")}: {t("all")}</option>
              <option value="en" className="bg-[#16181d]">{t("english")}</option>
              <option value="am" className="bg-[#16181d]">{t("amharic")}</option>
              <option value="bilingual" className="bg-[#16181d]">{t("bilingual")}</option>
            </select>
          </div>

          {/* 3. Category dropdown */}
          <div className="relative">
            <SlidersHorizontal className="absolute left-3.5 top-3.5 h-4 w-4 text-dark-muted" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-dark-border bg-[#16181d] text-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-semibold transition-all appearance-none cursor-pointer"
            >
              <option value="all" className="bg-[#16181d]">{t("category")}: {t("all")}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id} className="bg-[#16181d]">
                  {t("language") === "am" ? cat.nameAm : cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4. Sorting & Popular tags */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-dark-border">
          <div className="flex items-center gap-2 overflow-x-auto max-w-full no-scrollbar pb-1">
            <span className="text-xs font-bold text-dark-muted uppercase tracking-wider shrink-0 mr-1 font-mono">
              Popular tags:
            </span>
            {tagsList.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                  selectedTag === tag
                    ? "bg-gold text-slate-950 shadow-md shadow-gold/10"
                    : "bg-[#16181d] border border-dark-border text-dark-text hover:border-gold/30"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Sorter Selector */}
          <div className="flex items-center gap-2 relative">
            <ArrowUpDown className="h-4 w-4 text-dark-muted" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="pl-2 pr-6 py-1.5 rounded-lg bg-transparent hover:bg-[#16181d] text-white focus:outline-none text-xs font-bold transition-all appearance-none cursor-pointer border border-transparent hover:border-dark-border"
            >
              <option value="most-popular" className="bg-[#16181d]">{t("sortBy")}: {t("mostPopular")}</option>
              <option value="highest-rated" className="bg-[#16181d]">{t("sortBy")}: {t("highestRated")}</option>
              <option value="latest" className="bg-[#16181d]">{t("sortBy")}: {t("latest")}</option>
              <option value="oldest" className="bg-[#16181d]">{t("sortBy")}: {t("oldest")}</option>
            </select>
          </div>
        </div>

        {/* Active Filters Display */}
        {(search || language !== "all" || category !== "all" || selectedTag) && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs text-dark-muted font-semibold uppercase tracking-wider font-mono">Active Filters:</span>
            {search && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#16181d] text-dark-text border border-dark-border text-xs font-medium">
                Search: "{search}"
                <X className="h-3.5 w-3.5 text-dark-muted hover:text-white cursor-pointer" onClick={() => setSearch("")} />
              </span>
            )}
            {language !== "all" && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#16181d] text-dark-text border border-dark-border text-xs font-medium">
                Lang: {language === "en" ? t("english") : language === "am" ? t("amharic") : t("bilingual")}
                <X className="h-3.5 w-3.5 text-dark-muted hover:text-white cursor-pointer" onClick={() => setLanguage("all")} />
              </span>
            )}
            {category !== "all" && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#16181d] text-dark-text border border-dark-border text-xs font-medium">
                Cat: {category}
                <X className="h-3.5 w-3.5 text-dark-muted hover:text-white cursor-pointer" onClick={() => setCategory("all")} />
              </span>
            )}
            {selectedTag && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#16181d] text-dark-text border border-dark-border text-xs font-medium">
                Tag: #{selectedTag}
                <X className="h-3.5 w-3.5 text-dark-muted hover:text-white cursor-pointer" onClick={() => setSelectedTag("")} />
              </span>
            )}
            <button
              onClick={handleClearFilters}
              className="text-xs font-bold text-gold hover:underline cursor-pointer"
            >
              {t("clearFilters")}
            </button>
          </div>
        )}
      </div>

      {/* Catalog Results Bento Grid */}
      <AnimatePresence mode="wait">
        {loadingBooks ? (
          <motion.div key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-dark-card border border-dark-border rounded-2xl aspect-[3/5] flex flex-col p-4 space-y-4">
                <div className="bg-[#16181d] aspect-[3/4] rounded-xl" />
                <div className="h-4 bg-[#16181d] rounded w-1/3" />
                <div className="h-5 bg-[#16181d] rounded w-3/4" />
                <div className="h-4 bg-[#16181d] rounded w-1/2" />
              </div>
            ))}
          </motion.div>
        ) : books.length > 0 ? (
          <motion.div key="books" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="py-16 text-center max-w-md mx-auto space-y-4">
            <div className="p-4 bg-dark-card rounded-full w-16 h-16 flex items-center justify-center text-gold mx-auto border border-dark-border">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-white">{t("noBooksFound")}</h3>
            <p className="text-sm text-dark-muted">
              Try adjusting your language filters, searching for a different term, or exploring our categories.
            </p>
            <button
              onClick={handleClearFilters}
              className="px-5 py-2.5 rounded-xl bg-gold text-slate-950 hover:bg-gold-hover font-bold text-sm shadow-md cursor-pointer transition-transform hover:scale-105 active:scale-95"
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
