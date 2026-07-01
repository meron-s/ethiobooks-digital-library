import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import BookCard from "../components/BookCard";
import {
  User, Award, Calendar, Bookmark, Heart, BookOpen, Clock, Lock,
  ChevronRight, ArrowUpRight, ShieldCheck, CheckCircle2
} from "lucide-react";
import { motion } from "motion/react";

export default function ProfilePage() {
  const {
    language, t, user, logout, favorites, fetchFavorites, readingHistory, fetchReadingHistory,
    readingGoal, fetchReadingGoal, updateReadingGoal, changePassword, showToast
  } = useApp();
  
  const navigate = useNavigate();

  // Active tab inside profile page
  const [activeTab, setActiveTab] = useState<"shelf" | "history" | "goals" | "security">("shelf");

  // Goal Form state
  const [targetGoal, setTargetGoal] = useState(5);
  const [goalSuccess, setGoalSuccess] = useState("");

  // Change Password state
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [passSuccess, setPassSuccess] = useState("");
  const [passError, setPassError] = useState("");

  useEffect(() => {
    // Redirect if anonymous
    if (!user) {
      navigate("/auth");
      return;
    }

    // Load user dashboard records
    fetchFavorites();
    fetchReadingHistory();
    fetchReadingGoal(new Date().getFullYear());
  }, [user]);

  useEffect(() => {
    if (readingGoal) {
      setTargetGoal(readingGoal.targetBooks);
    }
  }, [readingGoal]);

  const handleUpdateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    setGoalSuccess("");
    try {
      await updateReadingGoal(new Date().getFullYear(), targetGoal);
      setGoalSuccess("Yearly reading target updated!");
    } catch (e: any) {
      showToast(e.message, "error");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassSuccess("");
    setPassError("");
    try {
      await changePassword(currentPass, newPass);
      setPassSuccess("Password updated successfully!");
      setCurrentPass("");
      setNewPass("");
    } catch (e: any) {
      setPassError(e.message);
      showToast(e.message, "error");
    }
  };

  if (!user) {
    return null;
  }

  // Calculate statistics
  const completedBooksCount = readingHistory.filter(h => h.progress === 100).length;
  const inProgressBooksCount = readingHistory.filter(h => h.progress < 100).length;
  const totalReadPages = readingHistory.reduce((sum, h) => sum + h.currentPage, 0);

  // Yearly goals statistics
  const goalTarget = readingGoal?.targetBooks || 5;
  const goalProgressPercent = Math.min(100, Math.round((completedBooksCount / goalTarget) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-dark-bg text-dark-text">
      {/* 1. Header Profile Banner Card */}
      <div className="rounded-3xl bg-dark-card text-white p-6 md:p-8 relative overflow-hidden shadow-2xl border border-dark-border flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 blur-2xl rounded-full" />
        
        <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
          {/* Avatar sphere */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-gold to-amber-500 border-4 border-dark-bg flex items-center justify-center font-serif font-bold text-3xl select-none text-slate-950">
            {user.username.charAt(0).toUpperCase()}
          </div>
          
          <div className="text-center md:text-left space-y-1.5">
            <h1 className="text-2xl font-serif font-bold tracking-tight">{user.username}</h1>
            <p className="text-xs font-mono text-dark-muted">{user.email}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-dark-bg border border-dark-border text-dark-muted font-bold uppercase tracking-wider font-mono">
                {user.role} Account
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-gold/10 text-gold font-bold uppercase tracking-wider font-mono">
                Streak active
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-5 py-2.5 bg-dark-bg hover:bg-[#16181d] text-white hover:text-gold text-xs font-bold rounded-xl transition-all border border-dark-border cursor-pointer select-none relative z-10"
        >
          {t("logout")}
        </button>
      </div>

      {/* 2. Platform stats banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-dark-card border border-dark-border shadow-md flex items-center gap-4">
          <div className="p-3 bg-[#16181d] rounded-xl text-gold">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-dark-muted uppercase tracking-wider">Completed</div>
            <div className="text-lg font-bold text-white font-mono mt-0.5">{completedBooksCount}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-dark-card border border-dark-border shadow-md flex items-center gap-4">
          <div className="p-3 bg-[#16181d] rounded-xl text-gold">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-dark-muted uppercase tracking-wider">In Progress</div>
            <div className="text-lg font-bold text-white font-mono mt-0.5">{inProgressBooksCount}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-dark-card border border-dark-border shadow-md flex items-center gap-4">
          <div className="p-3 bg-[#16181d] rounded-xl text-gold">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-dark-muted uppercase tracking-wider">Goal Progress</div>
            <div className="text-lg font-bold text-white font-mono mt-0.5">{goalProgressPercent}%</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-dark-card border border-dark-border shadow-md flex items-center gap-4">
          <div className="p-3 bg-[#16181d] rounded-xl text-gold">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-dark-muted uppercase tracking-wider">Pages Read</div>
            <div className="text-lg font-bold text-white font-mono mt-0.5">{totalReadPages}</div>
          </div>
        </div>
      </div>

      {/* 3. Segmented Profile tabs content area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left tabs list */}
        <div className="lg:col-span-1 space-y-1.5 shrink-0">
          <button
            onClick={() => setActiveTab("shelf")}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl text-xs font-bold uppercase tracking-wider font-mono transition-all border cursor-pointer ${
              activeTab === "shelf"
                ? "bg-gold text-slate-950 border-gold shadow-lg shadow-gold/10"
                : "border-transparent text-dark-muted hover:text-white hover:bg-dark-card"
            }`}
          >
            <span className="flex items-center gap-2">
              <Heart className="h-4.5 w-4.5" />
              {t("favorites")}
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl text-xs font-bold uppercase tracking-wider font-mono transition-all border cursor-pointer ${
              activeTab === "history"
                ? "bg-gold text-slate-950 border-gold shadow-lg shadow-gold/10"
                : "border-transparent text-dark-muted hover:text-white hover:bg-dark-card"
            }`}
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4.5 w-4.5" />
              {t("readingHistory")}
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            onClick={() => setActiveTab("goals")}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl text-xs font-bold uppercase tracking-wider font-mono transition-all border cursor-pointer ${
              activeTab === "goals"
                ? "bg-gold text-slate-950 border-gold shadow-lg shadow-gold/10"
                : "border-transparent text-dark-muted hover:text-white hover:bg-dark-card"
            }`}
          >
            <span className="flex items-center gap-2">
              <Award className="h-4.5 w-4.5" />
              {t("readingGoal")}
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl text-xs font-bold uppercase tracking-wider font-mono transition-all border cursor-pointer ${
              activeTab === "security"
                ? "bg-gold text-slate-950 border-gold shadow-lg shadow-gold/10"
                : "border-transparent text-dark-muted hover:text-white hover:bg-dark-card"
            }`}
          >
            <span className="flex items-center gap-2">
              <Lock className="h-4.5 w-4.5" />
              {t("changePassword")}
            </span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Right Tab window panels */}
        <div className="lg:col-span-3">
          {activeTab === "shelf" && (
            <div className="space-y-6">
              <div className="border-b border-dark-border pb-3 flex justify-between items-center">
                <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <Heart className="h-5 w-5 text-gold fill-gold" />
                  {t("favorites")}
                </h2>
                <span className="px-3 py-1 bg-[#16181d] dark:bg-[#16181d] rounded-lg text-xs font-mono font-bold text-dark-text border border-dark-border">
                  {favorites.length} books saved
                </span>
              </div>

              {favorites.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {favorites.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center border border-dashed border-dark-border rounded-3xl max-w-md mx-auto space-y-3">
                  <Heart className="h-8 w-8 text-dark-muted mx-auto" />
                  <p className="text-sm text-dark-muted font-light">
                    {t("noFavorites")}
                  </p>
                  <Link
                    to="/browse"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-hover text-slate-950 text-xs font-bold shadow-lg shadow-gold/10"
                  >
                    <span>Browse Books</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-950" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === "history" && (
            <div className="space-y-6">
              <div className="border-b border-dark-border pb-3">
                <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-gold" />
                  {t("readingHistory")}
                </h2>
              </div>

              {readingHistory.length > 0 ? (
                <div className="space-y-4">
                  {readingHistory.map((hist) => {
                    if (!hist.book) return null;
                    const bookTitle = language === "am" ? hist.book.titleAm : hist.book.title;

                    return (
                      <div
                        key={hist.bookId}
                        className="p-5 rounded-2xl bg-dark-card border border-dark-border flex flex-col sm:flex-row items-center gap-5 hover:border-gold/30 hover:shadow-xl transition-all"
                      >
                        {/* Book thumbnail cover */}
                        <div className="w-16 h-20 bg-[#0a0a0b] rounded-lg overflow-hidden shrink-0 border border-dark-border">
                          <img
                            src={hist.book.coverImage}
                            alt={hist.book.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Progress slider bar */}
                        <div className="grow space-y-3 w-full">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <Link to={`/book/${hist.bookId}`} className="font-serif font-bold text-white hover:text-gold transition-colors text-sm line-clamp-1">
                              {bookTitle}
                            </Link>
                            <span className="text-[10px] text-dark-muted shrink-0 font-mono">
                              {t("lastReadOn")}: {new Date(hist.lastRead).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="grow bg-dark-bg h-2.5 rounded-full overflow-hidden border border-dark-border">
                              <div
                                className="bg-gold h-full rounded-full transition-all duration-500"
                                style={{ width: `${hist.progress}%` }}
                              />
                            </div>
                            <span className="text-xs font-bold text-gold font-mono w-10 text-right">
                              {hist.progress}%
                            </span>
                          </div>

                          <div className="flex justify-between items-center text-[11px] text-dark-muted font-medium font-mono">
                            <span>Read {hist.currentPage} / {hist.book.pages} pages</span>
                            {hist.progress === 100 && (
                              <span className="text-gold flex items-center gap-1 font-bold">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Finished
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-16 text-center border border-dashed border-dark-border rounded-3xl max-w-md mx-auto space-y-3">
                  <Clock className="h-8 w-8 text-dark-muted mx-auto" />
                  <p className="text-sm text-dark-muted font-light">
                    {t("noHistory")}
                  </p>
                  <Link
                    to="/browse"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-hover text-slate-950 text-xs font-bold shadow-lg shadow-gold/10"
                  >
                    <span>Discover Books</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === "goals" && (
            <div className="space-y-6">
              <div className="border-b border-dark-border pb-3">
                <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <Award className="h-5 w-5 text-gold" />
                  {t("readingGoal")}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                {/* Form setting */}
                <div className="md:col-span-5 p-6 rounded-2xl bg-dark-card border border-dark-border space-y-4">
                  <h3 className="text-xs font-bold text-dark-muted uppercase tracking-wider font-mono">{t("setNewGoal")}</h3>
                  <p className="text-xs text-dark-muted leading-relaxed font-light">
                    {t("readingGoalDesc")}
                  </p>

                  <form onSubmit={handleUpdateGoal} className="space-y-4">
                    {goalSuccess && <p className="text-xs text-gold font-bold">{goalSuccess}</p>}

                    <div>
                      <label className="block text-xs font-semibold text-dark-muted mb-1.5 font-mono">Target books count for {new Date().getFullYear()}</label>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        value={targetGoal}
                        onChange={(e) => setTargetGoal(Number(e.target.value))}
                        className="px-3 py-2 rounded-lg border border-dark-border bg-[#16181d] text-white font-bold font-mono focus:outline-none w-24 focus:border-gold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-4 py-2 bg-gold hover:bg-gold-hover text-slate-950 text-xs font-bold rounded-lg shadow-md shadow-gold/10 cursor-pointer"
                    >
                      Update Goal
                    </button>
                  </form>
                </div>

                {/* Progress Wheel details */}
                <div className="md:col-span-7 p-6 rounded-2xl bg-dark-card border border-dark-border space-y-6 text-center">
                  <span className="text-xs font-bold text-dark-muted uppercase tracking-wider font-mono">Goal Progress Analytics</span>
                  
                  {/* Circle Graphic */}
                  <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        stroke="currentColor"
                        strokeWidth="10"
                        className="text-[#16181d]"
                        fill="transparent"
                      />
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        stroke="currentColor"
                        strokeWidth="10"
                        className="text-gold"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 60}
                        strokeDashoffset={2 * Math.PI * 60 * (1 - goalProgressPercent / 100)}
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold font-mono text-white">
                        {completedBooksCount}
                      </span>
                      <span className="text-[10px] text-dark-muted font-bold uppercase font-mono">
                        of {goalTarget} books
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-dark-muted leading-relaxed font-light">
                    You have successfully completed <span className="font-bold text-gold">{completedBooksCount} {t("booksCompleted")}</span> out of your target of <span className="font-bold">{goalTarget}</span> for the year. Keeping up the momentum is key!
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <div className="border-b border-dark-border pb-3">
                <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <Lock className="h-5 w-5 text-gold" />
                  {t("changePassword")}
                </h2>
              </div>

              <form onSubmit={handleChangePassword} className="max-w-md p-6 rounded-2xl bg-dark-card border border-dark-border space-y-4 shadow-xl">
                {passSuccess && <p className="text-xs text-gold font-bold">{passSuccess}</p>}
                {passError && <p className="text-xs text-rose-500 font-bold">{passError}</p>}

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-dark-muted uppercase tracking-wider font-mono">{t("currentPassword")}</label>
                  <input
                    type="password"
                    value={currentPass}
                    onChange={(e) => setCurrentPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 rounded-xl border border-dark-border bg-[#16181d] text-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-medium transition-all"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-dark-muted uppercase tracking-wider font-mono">{t("newPassword")}</label>
                  <input
                    type="password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 rounded-xl border border-dark-border bg-[#16181d] text-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-medium transition-all"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="px-4 py-2.5 bg-gold hover:bg-gold-hover text-slate-950 font-bold rounded-lg text-xs cursor-pointer shadow-md shadow-gold/10"
                >
                  {t("updatePassword")}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
