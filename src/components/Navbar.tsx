import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { BookOpen, User, Shield, LogOut, Menu, X, Languages } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const { language, setLanguage, user, logout, t } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: t("home"), path: "/" },
    { name: t("browse"), path: "/browse" },
    { name: t("authors"), path: "/authors" }
  ];

  // Check if link is active
  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-dark-border bg-[#0a0a0b]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Navigation */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-gold p-2 rounded-lg text-slate-950 shadow-md shadow-gold/10 group-hover:scale-105 transition-transform duration-200">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tight text-white">
                Ethio<span className="text-gold">Books</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex ml-10 space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? "border-gold text-gold"
                      : "border-transparent text-dark-muted hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Action Area */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === "en" ? "am" : "en")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dark-border bg-[#16181d] hover:bg-[#2d2d30] transition-colors text-dark-text text-sm font-medium"
              title="Toggle Language"
            >
              <Languages className="h-4 w-4 text-gold" />
              <span>{language === "en" ? "አማርኛ" : "English"}</span>
            </button>

            {/* Auth Buttons */}
            {user ? (
              <div className="flex items-center gap-3">
                {user.role === "admin" && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-gold-light text-gold hover:bg-gold/20 transition-all border border-gold-border"
                  >
                    <Shield className="h-4.5 w-4.5" />
                    <span>{t("admin")}</span>
                  </Link>
                )}

                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[#16181d] text-dark-text transition-colors"
                >
                  <div className="bg-[#16181d] h-8 w-8 rounded-full flex items-center justify-center font-bold text-gold border border-dark-border">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold">{user.username}</span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg hover:bg-rose-950/20 text-dark-muted hover:text-rose-400 transition-colors"
                  title={t("logout")}
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/auth"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-dark-muted hover:text-white transition-colors"
                >
                  {t("login")}
                </Link>
                <Link
                  to="/auth?register=true"
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-gold hover:bg-gold-hover text-slate-950 shadow-md shadow-gold/10 hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
                >
                  {t("register")}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-3">
            {/* Mobile Language Toggle */}
            <button
              onClick={() => setLanguage(language === "en" ? "am" : "en")}
              className="p-2 rounded-lg border border-dark-border text-dark-text bg-[#16181d]"
            >
              <Languages className="h-5 w-5 text-gold" />
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-dark-muted hover:text-white hover:bg-[#16181d] focus:outline-none transition-colors"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass border-b border-dark-border bg-[#0a0a0b]/95 overflow-hidden"
          >
            <div className="py-3 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-semibold ${
                isActive(item.path)
                  ? "bg-[#16181d] text-gold border-l-2 border-gold"
                  : "text-dark-text hover:bg-[#16181d]"
              }`}
            >
              {item.name}
            </Link>
          ))}

          <hr className="border-dark-border my-2" />

          {user ? (
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-3 px-3 py-1">
                <div className="bg-[#16181d] h-9 w-9 rounded-full flex items-center justify-center font-bold text-gold border border-dark-border">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{user.username}</div>
                  <div className="text-xs text-dark-muted">{user.email}</div>
                </div>
              </div>

              {user.role === "admin" && (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-gold hover:bg-[#16181d]"
                >
                  <Shield className="h-5 w-5" />
                  <span>{t("admin")} Dashboard</span>
                </Link>
              )}

              <Link
                to="/profile"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-dark-text hover:bg-[#16181d]"
              >
                <User className="h-5 w-5" />
                <span>{t("profile")}</span>
              </Link>

              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="flex w-full items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-rose-400 hover:bg-rose-950/20 text-left"
              >
                <LogOut className="h-5 w-5" />
                <span>{t("logout")}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-4 py-2 border border-dark-border rounded-lg text-sm font-semibold text-dark-text bg-[#16181d]"
              >
                {t("login")}
              </Link>
              <Link
                to="/auth?register=true"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-4 py-2 bg-gold hover:bg-gold-hover text-slate-950 rounded-lg text-sm font-semibold shadow-md shadow-gold/10"
              >
                {t("register")}
              </Link>
            </div>
          )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
