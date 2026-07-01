import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../utils/translations.js";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
}

// Import local types that mirror our DB structures
export interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user";
  language: "en" | "am";
  createdAt: string;
}

export interface Book {
  id: string;
  title: string;
  titleAm: string;
  author: string;
  authorId: string;
  language: "en" | "am" | "bilingual";
  category: string;
  categoryId: string;
  coverImage: string;
  description: string;
  descriptionAm: string;
  pages: number;
  publicationYear: number;
  publisher: string;
  ISBN: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  readOnlineLink: string;
  purchaseLink: string;
  source: string;
  licenseType: string;
  availability: "available" | "purchase" | "out-of-stock";
  views: number;
  downloads: number;
}

export interface Author {
  id: string;
  name: string;
  nameAm: string;
  bio: string;
  bioAm: string;
  image: string;
  birthYear: number;
  deathYear: number | null | string;
}

export interface Category {
  id: string;
  name: string;
  nameAm: string;
  icon: string;
}

export interface Review {
  id: string;
  bookId: string;
  bookTitle: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  createdAt: string;
  status: "approved" | "pending" | "flagged";
}

export interface ReadingProgress {
  userId: string;
  bookId: string;
  currentPage: number;
  progress: number;
  lastRead: string;
  book?: Book;
}

export interface Bookmark {
  id: string;
  userId: string;
  bookId: string;
  page: number;
  note: string;
  createdAt: string;
}

export interface ReadingGoal {
  userId: string;
  year: number;
  targetBooks: number;
}

interface AppContextType {
  language: "en" | "am";
  setLanguage: (lang: "en" | "am") => void;
  t: (key: string) => string;
  
  toasts: Toast[];
  showToast: (message: string, type?: "success" | "error" | "info" | "warning") => void;
  removeToast: (id: string) => void;
  
  user: User | null;
  token: string | null;
  loadingAuth: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string, language?: "en" | "am") => Promise<void>;
  logout: () => void;
  changePassword: (currentPass: string, newPass: string) => Promise<void>;

  books: Book[];
  loadingBooks: boolean;
  categories: Category[];
  authors: Author[];
  fetchBooks: (filters?: { search?: string; language?: string; category?: string; sort?: string; tag?: string }) => Promise<void>;
  fetchBookById: (id: string) => Promise<Book>;
  fetchAuthors: () => Promise<void>;
  fetchCategories: () => Promise<void>;

  // User Actions
  favorites: Book[];
  fetchFavorites: () => Promise<void>;
  toggleFavorite: (bookId: string) => Promise<boolean>;
  readingHistory: ReadingProgress[];
  fetchReadingHistory: () => Promise<void>;
  updateReadingProgress: (bookId: string, currentPage: number) => Promise<ReadingProgress>;
  bookmarks: Bookmark[];
  fetchBookmarks: (bookId: string) => Promise<void>;
  addBookmark: (bookId: string, page: number, note: string) => Promise<Bookmark>;
  deleteBookmark: (bookmarkId: string, bookId: string) => Promise<void>;
  readingGoal: ReadingGoal | null;
  fetchReadingGoal: (year: number) => Promise<void>;
  updateReadingGoal: (year: number, targetBooks: number) => Promise<void>;

  // Reviews
  bookReviews: Review[];
  fetchReviewsForBook: (bookId: string) => Promise<void>;
  addReview: (bookId: string, rating: number, comment: string) => Promise<Review>;

  // Admin Operations
  adminAddBook: (data: any) => Promise<Book>;
  adminUpdateBook: (id: string, data: any) => Promise<Book>;
  adminDeleteBook: (id: string) => Promise<void>;
  adminAddAuthor: (data: any) => Promise<Author>;
  adminUpdateAuthor: (id: string, data: any) => Promise<Author>;
  adminDeleteAuthor: (id: string) => Promise<void>;
  adminAddCategory: (data: any) => Promise<Category>;
  adminDeleteCategory: (id: string) => Promise<void>;
  adminFetchUsers: () => Promise<Omit<User, "passwordHash" | "salt">[]>;
  adminDeleteUser: (id: string) => Promise<void>;
  adminFetchReviews: () => Promise<Review[]>;
  adminUpdateReviewStatus: (id: string, status: "approved" | "pending" | "flagged") => Promise<void>;
  adminDeleteReview: (id: string) => Promise<void>;
  adminFetchAnalytics: () => Promise<any>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLangState] = useState<"en" | "am">("en");
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const [books, setBooks] = useState<Book[]>([]);
  const [loadingBooks, setLoadingBooks] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);

  const [favorites, setFavorites] = useState<Book[]>([]);
  const [readingHistory, setReadingHistory] = useState<ReadingProgress[]>([]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [readingGoal, setReadingGoal] = useState<ReadingGoal | null>(null);
  const [bookReviews, setBookReviews] = useState<Review[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: "success" | "error" | "info" | "warning" = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Localization translator helper
  const t = (key: string): string => {
    const dict = translations[language] as any;
    if (dict && dict[key]) {
      return dict[key];
    }
    // Fallback to English dictionary
    const enDict = translations.en as any;
    return enDict[key] || key;
  };

  const setLanguage = (lang: "en" | "am") => {
    setLangState(lang);
    localStorage.setItem("ethio_lang", lang);
  };

  // Initialize and check credentials
  useEffect(() => {
    const storedLang = localStorage.getItem("ethio_lang") as "en" | "am";
    if (storedLang === "en" || storedLang === "am") {
      setLangState(storedLang);
    }

    const storedToken = localStorage.getItem("ethio_token");
    if (storedToken) {
      setToken(storedToken);
      fetchUserProfile(storedToken);
    } else {
      setLoadingAuth(false);
    }

    // Initial collections fetching
    fetchCategories();
    fetchAuthors();
    fetchBooks();
  }, []);

  const fetchUserProfile = async (authToken: string) => {
    try {
      const res = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        // Token expired/invalid
        logout();
      }
    } catch {
      logout();
    } finally {
      setLoadingAuth(false);
    }
  };

  // Auth Functions
  const login = async (email: string, password: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Login failed");
    }
    localStorage.setItem("ethio_token", data.token);
    setToken(data.token);
    setUser(data.user);
    if (data.user.language) {
      setLanguage(data.user.language);
    }
    showToast(`Welcome back, ${data.user.username}! Logged in successfully.`, "success");
  };

  const register = async (username: string, email: string, password: string, lang: "en" | "am" = "en") => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password, language: lang })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Registration failed");
    }
    localStorage.setItem("ethio_token", data.token);
    setToken(data.token);
    setUser(data.user);
    setLanguage(data.user.language);
    showToast(`Account created successfully! Welcome, ${data.user.username}.`, "success");
  };

  const logout = () => {
    localStorage.removeItem("ethio_token");
    setToken(null);
    setUser(null);
    setFavorites([]);
    setReadingHistory([]);
    setBookmarks([]);
    setReadingGoal(null);
    showToast("Logged out successfully. Have a nice day!", "info");
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    const res = await fetch("/api/auth/password", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ currentPassword, newPassword })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Password change failed");
    }
    showToast("Your password was updated successfully.", "success");
  };

  // Books / Catalog Functions
  const fetchBooks = async (filters?: { search?: string; language?: string; category?: string; sort?: string; tag?: string }) => {
    setLoadingBooks(true);
    try {
      let url = "/api/books?";
      if (filters) {
        Object.entries(filters).forEach(([key, val]) => {
          if (val) url += `${key}=${encodeURIComponent(val)}&`;
        });
      }
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setBooks(data);
      }
    } catch (e) {
      console.error("Error fetching books", e);
    } finally {
      setLoadingBooks(false);
    }
  };

  const fetchBookById = async (id: string): Promise<Book> => {
    const res = await fetch(`/api/books/${id}`);
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Book not found");
    }
    return data as Book;
  };

  const fetchAuthors = async () => {
    try {
      const res = await fetch("/api/authors");
      if (res.ok) {
        const data = await res.json();
        setAuthors(data);
      }
    } catch (e) {
      console.error("Error fetching authors", e);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (e) {
      console.error("Error fetching categories", e);
    }
  };

  // User Actions (Favorites, History, Bookmarks, Goals)
  const fetchFavorites = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/favorites", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setFavorites(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleFavorite = async (bookId: string): Promise<boolean> => {
    if (!token) throw new Error("Please log in to add to favorites.");
    const res = await fetch("/api/favorites/toggle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ bookId })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to toggle favorite");
    
    // Refresh local favorites
    fetchFavorites();
    showToast(data.isFavorite ? "Added to your Favorites!" : "Removed from your Favorites.", "success");
    return data.isFavorite;
  };

  const fetchReadingHistory = async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/history", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setReadingHistory(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const updateReadingProgress = async (bookId: string, currentPage: number): Promise<ReadingProgress> => {
    if (!token) throw new Error("Please log in to update progress.");
    const res = await fetch("/api/history/progress", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ bookId, currentPage })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to save reading progress");
    
    fetchReadingHistory();
    return data;
  };

  const fetchBookmarks = async (bookId: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/bookmarks/${bookId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setBookmarks(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const addBookmark = async (bookId: string, page: number, note: string): Promise<Bookmark> => {
    if (!token) throw new Error("Please log in to create a bookmark.");
    const res = await fetch("/api/bookmarks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ bookId, page, note })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to save bookmark");
    
    fetchBookmarks(bookId);
    showToast(`Bookmarked page ${page}!`, "success");
    return data;
  };

  const deleteBookmark = async (bookmarkId: string, bookId: string) => {
    if (!token) return;
    const res = await fetch(`/api/bookmarks/${bookmarkId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      fetchBookmarks(bookId);
      showToast("Bookmark removed successfully.", "info");
    } else {
      const data = await res.json();
      throw new Error(data.error || "Failed to delete bookmark");
    }
  };

  const fetchReadingGoal = async (year: number) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/goals/${year}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setReadingGoal(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const updateReadingGoal = async (year: number, targetBooks: number) => {
    if (!token) throw new Error("Please log in to set a reading goal.");
    const res = await fetch("/api/goals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ year, targetBooks })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to save reading goal");
    setReadingGoal(data);
    showToast(`Your yearly reading goal has been updated to ${targetBooks} books!`, "success");
  };

  // Review functions
  const fetchReviewsForBook = async (bookId: string) => {
    try {
      const res = await fetch(`/api/books/${bookId}/reviews`);
      if (res.ok) {
        const data = await res.json();
        setBookReviews(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const addReview = async (bookId: string, rating: number, comment: string): Promise<Review> => {
    if (!token) throw new Error("Please log in to leave an review.");
    const res = await fetch(`/api/books/${bookId}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ rating, comment })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to save review");
    
    // Refresh reviews and catalog (to update rating scores)
    fetchReviewsForBook(bookId);
    fetchBooks();
    showToast("Review submitted successfully! Thank you for sharing.", "success");
    return data;
  };

  // ----------------------------------------------------
  // ADMIN SERVICE LOGIC
  // ----------------------------------------------------

  const adminAddBook = async (bookData: any): Promise<Book> => {
    const res = await fetch("/api/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(bookData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin add book failed");
    fetchBooks();
    return data;
  };

  const adminUpdateBook = async (id: string, bookData: any): Promise<Book> => {
    const res = await fetch(`/api/books/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(bookData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin edit book failed");
    fetchBooks();
    return data;
  };

  const adminDeleteBook = async (id: string) => {
    const res = await fetch(`/api/books/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin delete book failed");
    fetchBooks();
  };

  const adminAddAuthor = async (authorData: any): Promise<Author> => {
    const res = await fetch("/api/authors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(authorData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin add author failed");
    fetchAuthors();
    return data;
  };

  const adminUpdateAuthor = async (id: string, authorData: any): Promise<Author> => {
    const res = await fetch(`/api/authors/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(authorData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin edit author failed");
    fetchAuthors();
    return data;
  };

  const adminDeleteAuthor = async (id: string) => {
    const res = await fetch(`/api/authors/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin delete author failed");
    fetchAuthors();
  };

  const adminAddCategory = async (catData: any): Promise<Category> => {
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(catData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin add category failed");
    fetchCategories();
    return data;
  };

  const adminDeleteCategory = async (id: string) => {
    const res = await fetch(`/api/categories/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin delete category failed");
    fetchCategories();
  };

  const adminFetchUsers = async (): Promise<Omit<User, "passwordHash" | "salt">[]> => {
    const res = await fetch("/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin users fetch failed");
    return data;
  };

  const adminDeleteUser = async (id: string) => {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin delete user failed");
  };

  const adminFetchReviews = async (): Promise<Review[]> => {
    const res = await fetch("/api/admin/reviews", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin reviews fetch failed");
    return data;
  };

  const adminUpdateReviewStatus = async (id: string, status: "approved" | "pending" | "flagged") => {
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin moderate review failed");
  };

  const adminDeleteReview = async (id: string) => {
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin delete review failed");
  };

  const adminFetchAnalytics = async (): Promise<any> => {
    const res = await fetch("/api/admin/analytics", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admin analytics fetch failed");
    return data;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        user,
        token,
        loadingAuth,
        login,
        register,
        logout,
        changePassword,
        books,
        loadingBooks,
        categories,
        authors,
        fetchBooks,
        fetchBookById,
        fetchAuthors,
        fetchCategories,
        favorites,
        fetchFavorites,
        toggleFavorite,
        readingHistory,
        fetchReadingHistory,
        updateReadingProgress,
        bookmarks,
        fetchBookmarks,
        addBookmark,
        deleteBookmark,
        readingGoal,
        fetchReadingGoal,
        updateReadingGoal,
        bookReviews,
        fetchReviewsForBook,
        addReview,
        adminAddBook,
        adminUpdateBook,
        adminDeleteBook,
        adminAddAuthor,
        adminUpdateAuthor,
        adminDeleteAuthor,
        adminAddCategory,
        adminDeleteCategory,
        adminFetchUsers,
        adminDeleteUser,
        adminFetchReviews,
        adminUpdateReviewStatus,
        adminDeleteReview,
        adminFetchAnalytics,
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
      <ToastOverlay toasts={toasts} removeToast={removeToast} />
    </AppContext.Provider>
  );
}

function ToastOverlay({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: string) => void }) {
  return (
    <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let icon = <Info className="h-5 w-5 text-blue-400" />;
          let borderClass = "border-blue-500/30";
          let bgClass = "bg-[#101216]/95";

          if (toast.type === "success") {
            icon = <CheckCircle2 className="h-5 w-5 text-gold" />;
            borderClass = "border-gold/30";
          } else if (toast.type === "error") {
            icon = <AlertCircle className="h-5 w-5 text-rose-500" />;
            borderClass = "border-rose-500/30";
          } else if (toast.type === "warning") {
            icon = <AlertTriangle className="h-5 w-5 text-amber-500" />;
            borderClass = "border-amber-500/30";
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
              className={`pointer-events-auto p-4 rounded-2xl border ${borderClass} ${bgClass} shadow-2xl flex items-start gap-3 backdrop-blur-md relative overflow-hidden`}
            >
              {/* Subtle accent bar at the left */}
              <div 
                className="absolute top-0 bottom-0 left-0 w-1" 
                style={{ 
                  backgroundColor: toast.type === 'success' ? '#c9a86a' : toast.type === 'error' ? '#f43f5e' : toast.type === 'warning' ? '#f59e0b' : '#60a5fa' 
                }} 
              />
              
              <div className="shrink-0 mt-0.5 ml-1">{icon}</div>
              <div className="grow">
                <p className="text-xs font-medium text-white leading-relaxed select-none pr-4">{toast.message}</p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 p-1 rounded-md hover:bg-white/5 text-dark-muted hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
