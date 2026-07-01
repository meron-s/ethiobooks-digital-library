import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Mail, Lock, User as UserIcon, Languages, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

export default function AuthPage() {
  const { t, login, register, user, language } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const isRegisterParam = searchParams.get("register") === "true";
  const [isRegister, setIsRegister] = useState(isRegisterParam);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If user is already logged in, redirect to home
    if (user) {
      navigate("/");
    }
  }, [user]);

  useEffect(() => {
    setIsRegister(isRegisterParam);
  }, [isRegisterParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        if (!username || !email || !password) {
          throw new Error("All registration fields are required.");
        }
        await register(username, email, password, language);
      } else {
        if (!email || !password) {
          throw new Error("Email and password are required.");
        }
        await login(email, password);
      }
      navigate("/");
    } catch (e: any) {
      setError(e.message || "Authentication failed. Please verify credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden bg-dark-bg text-dark-text">
      {/* Background radial shapes */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gold/5 blur-3xl rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/5 blur-3xl rounded-full" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md p-8 rounded-3xl bg-dark-card border border-dark-border shadow-2xl relative z-10 space-y-6"
      >
        {/* Header Title */}
        <div className="text-center space-y-1.5">
          <h2 className="text-2xl font-serif font-bold text-white tracking-tight leading-none">
            {isRegister ? t("registerTitle") : t("welcomeBack")}
          </h2>
          <p className="text-xs text-dark-muted font-light">
            {isRegister ? t("registerDesc") : t("welcomeDesc")}
          </p>
        </div>

        {/* Error notice */}
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-900 text-rose-400 flex items-start gap-2 text-xs font-semibold leading-relaxed">
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username (Registration Only) */}
          {isRegister && (
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-dark-muted uppercase tracking-wider font-mono">{t("username")}</label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-3.5 h-4 w-4 text-dark-muted" />
                <input
                  type="text"
                  placeholder="e.g. eleni12"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-dark-border bg-[#16181d] text-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-medium transition-all"
                  required
                />
              </div>
            </div>
          )}

          {/* Email Address */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-dark-muted uppercase tracking-wider font-mono">{t("emailAddress")}</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-dark-muted" />
              <input
                type="email"
                placeholder="e.g. reader@ethiobooks.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-dark-border bg-[#16181d] text-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-medium transition-all"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-dark-muted uppercase tracking-wider font-mono">{t("password")}</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-dark-muted" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-dark-border bg-[#16181d] text-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-medium transition-all"
                required
              />
            </div>
          </div>

          {/* Action trigger */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gold hover:bg-gold-hover disabled:bg-gold/40 text-slate-950 font-bold rounded-xl text-sm shadow-lg shadow-gold/10 hover:shadow-gold/20 hover:scale-[1.01] transition-all flex items-center justify-center cursor-pointer"
          >
            {loading ? "Please wait..." : isRegister ? t("registerBtn") : t("loginBtn")}
          </button>
        </form>

        <hr className="border-dark-border" />

        {/* Switch Auth mode triggers */}
        <p className="text-center text-xs text-dark-muted">
          {isRegister ? t("hasAccount") : t("noAccount")}{" "}
          <button
            onClick={() => {
              setError("");
              setIsRegister(!isRegister);
            }}
            className="text-gold font-bold hover:underline cursor-pointer"
          >
            {isRegister ? t("loginBtn") : t("registerBtn")}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
