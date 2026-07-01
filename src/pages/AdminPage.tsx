import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp, Book, Author, Category, Review } from "../context/AppContext";
import {
  Shield, BarChart2, BookOpen, User, Layers, MessageSquare, Trash2,
  Edit2, Plus, Check, AlertTriangle, Users, Eye, HelpCircle
} from "lucide-react";
import { motion } from "motion/react";

export default function AdminPage() {
  const {
    t, user, books, categories, authors,
    adminAddBook, adminUpdateBook, adminDeleteBook,
    adminAddAuthor, adminUpdateAuthor, adminDeleteAuthor,
    adminAddCategory, adminDeleteCategory,
    adminFetchUsers, adminDeleteUser,
    adminFetchReviews, adminUpdateReviewStatus, adminDeleteReview,
    adminFetchAnalytics
  } = useApp();

  const navigate = useNavigate();

  // Redirect non-admin users
  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    }
  }, [user]);

  const [activeTab, setActiveTab] = useState<"overview" | "books" | "authors" | "categories" | "reviews" | "users">("overview");

  // Admin fetched collections state
  const [usersList, setUsersList] = useState<any[]>([]);
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [analytics, setAnalytics] = useState<any>({
    totalBooks: 0,
    totalUsers: 0,
    totalAuthors: 0,
    totalReviews: 0,
    totalViews: 0,
    popularCategory: "None"
  });

  // Modal / Form States
  const [showBookModal, setShowBookModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [bookForm, setBookForm] = useState({
    title: "", titleAm: "", author: "", authorId: "", language: "en" as "en" | "am" | "bilingual",
    category: "", categoryId: "", coverImage: "", description: "", descriptionAm: "",
    pages: 200, publicationYear: 2020, publisher: "", ISBN: "",
    readOnlineLink: "", purchaseLink: "", source: "Project Gutenberg",
    licenseType: "Public Domain", availability: "available" as "available" | "purchase"
  });

  const [showAuthorModal, setShowAuthorModal] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [authorForm, setAuthorForm] = useState({
    name: "", nameAm: "", bio: "", bioAm: "", image: "", birthYear: 1900, deathYear: ""
  });

  const [showCatModal, setShowCatModal] = useState(false);
  const [catForm, setCatForm] = useState({ name: "", nameAm: "", icon: "Layers" });

  useEffect(() => {
    if (user?.role === "admin") {
      loadAdminCollections();
    }
  }, [user, activeTab]);

  const loadAdminCollections = async () => {
    try {
      if (activeTab === "overview") {
        const stats = await adminFetchAnalytics();
        setAnalytics(stats);
      } else if (activeTab === "users") {
        const list = await adminFetchUsers();
        setUsersList(list);
      } else if (activeTab === "reviews") {
        const list = await adminFetchReviews();
        setReviewsList(list);
      }
    } catch (e: any) {
      console.error(e.message);
    }
  };

  // ----------------------------------------------------
  // BOOK CRUD HANDLERS
  // ----------------------------------------------------

  const openAddBook = () => {
    setEditingBook(null);
    setBookForm({
      title: "", titleAm: "", author: "", authorId: authors[0]?.id || "", language: "en",
      category: categories[0]?.name || "", categoryId: categories[0]?.id || "",
      coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
      description: "", descriptionAm: "", pages: 250, publicationYear: 2020, publisher: "", ISBN: "",
      readOnlineLink: "", purchaseLink: "", source: "Project Gutenberg",
      licenseType: "Public Domain", availability: "available"
    });
    setShowBookModal(true);
  };

  const openEditBook = (book: Book) => {
    setEditingBook(book);
    setBookForm({
      title: book.title, titleAm: book.titleAm, author: book.author, authorId: book.authorId, language: book.language,
      category: book.category, categoryId: book.categoryId, coverImage: book.coverImage,
      description: book.description, descriptionAm: book.descriptionAm, pages: book.pages,
      publicationYear: book.publicationYear, publisher: book.publisher, ISBN: book.ISBN,
      readOnlineLink: book.readOnlineLink, purchaseLink: book.purchaseLink, source: book.source,
      licenseType: book.licenseType, availability: book.availability as "available" | "purchase"
    });
    setShowBookModal(true);
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Find corresponding Author name
      const authObj = authors.find(a => a.id === bookForm.authorId);
      const categoryObj = categories.find(c => c.id === bookForm.categoryId);

      const finalForm = {
        ...bookForm,
        author: authObj ? authObj.name : bookForm.author,
        category: categoryObj ? categoryObj.name : bookForm.category
      };

      if (editingBook) {
        await adminUpdateBook(editingBook.id, finalForm);
        alert("Book updated successfully!");
      } else {
        await adminAddBook(finalForm);
        alert("Book created successfully!");
      }
      setShowBookModal(false);
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleBookDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this book from the catalog?")) return;
    try {
      await adminDeleteBook(id);
      alert("Book deleted.");
    } catch (e: any) {
      alert(e.message);
    }
  };

  // ----------------------------------------------------
  // AUTHOR CRUD HANDLERS
  // ----------------------------------------------------

  const openAddAuthor = () => {
    setEditingAuthor(null);
    setAuthorForm({
      name: "", nameAm: "", bio: "", bioAm: "",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
      birthYear: 1910, deathYear: ""
    });
    setShowAuthorModal(true);
  };

  const openEditAuthor = (auth: Author) => {
    setEditingAuthor(auth);
    setAuthorForm({
      name: auth.name, nameAm: auth.nameAm, bio: auth.bio, bioAm: auth.bioAm,
      image: authorForm.image, birthYear: auth.birthYear, deathYear: String(auth.deathYear || "")
    });
    setShowAuthorModal(true);
  };

  const handleAuthorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAuthor) {
        await adminUpdateAuthor(editingAuthor.id, authorForm);
        alert("Author details updated!");
      } else {
        await adminAddAuthor(authorForm);
        alert("Author added successfully!");
      }
      setShowAuthorModal(false);
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleAuthorDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this Author profile? All catalog books written by them will retain references.")) return;
    try {
      await adminDeleteAuthor(id);
      alert("Author deleted.");
    } catch (e: any) {
      alert(e.message);
    }
  };

  // ----------------------------------------------------
  // CATEGORY CRUD HANDLERS
  // ----------------------------------------------------

  const handleCatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminAddCategory(catForm);
      setCatForm({ name: "", nameAm: "", icon: "Layers" });
      setShowCatModal(false);
      alert("Category created.");
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleCatDelete = async (id: string) => {
    if (!confirm("Delete this Category?")) return;
    try {
      await adminDeleteCategory(id);
      alert("Category removed.");
    } catch (e: any) {
      alert(e.message);
    }
  };

  // ----------------------------------------------------
  // REVIEW MODERATION & USER HANDLERS
  // ----------------------------------------------------

  const handleReviewModerate = async (id: string, status: "approved" | "flagged") => {
    try {
      await adminUpdateReviewStatus(id, status);
      await loadAdminCollections();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleReviewDelete = async (id: string) => {
    if (!confirm("Delete this review permanently?")) return;
    try {
      await adminDeleteReview(id);
      await loadAdminCollections();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleUserDelete = async (id: string) => {
    if (id === "admin") return alert("Cannot delete administrator account!");
    if (!confirm("Delete this user? All their favorites and progress logs will be wiped!")) return;
    try {
      await adminDeleteUser(id);
      await loadAdminCollections();
      alert("User deleted.");
    } catch (e: any) {
      alert(e.message);
    }
  };

  if (!user || user.role !== "admin") return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page header banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-3xl font-sans font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Shield className="h-7 w-7 text-amber-500" />
            {t("adminDashboard")}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Control center to curate legal publications, moderate user feedback, and review platform activity.
          </p>
        </div>
      </div>

      {/* Modern Dashboard tabs slider header */}
      <div className="flex overflow-x-auto gap-1 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-2xl max-w-max">
        {(["overview", "books", "authors", "categories", "reviews", "users"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all select-none ${
              activeTab === tab
                ? "bg-white text-slate-950 dark:bg-slate-900 dark:text-white shadow-md"
                : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab window contents */}
      <div className="pt-2">
        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Stat counts row */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                <div className="text-emerald-500 mb-2"><BookOpen className="h-5 w-5" /></div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Books</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-0.5">{analytics.totalBooks}</div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                <div className="text-blue-500 mb-2"><Users className="h-5 w-5" /></div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Users</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-0.5">{analytics.totalUsers}</div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                <div className="text-purple-500 mb-2"><User className="h-5 w-5" /></div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Authors</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-0.5">{analytics.totalAuthors}</div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                <div className="text-amber-500 mb-2"><MessageSquare className="h-5 w-5" /></div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Reviews Logged</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-0.5">{analytics.totalReviews}</div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm col-span-2 lg:col-span-1">
                <div className="text-teal-500 mb-2"><Eye className="h-5 w-5" /></div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Book Views</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-0.5">{analytics.totalViews}</div>
              </div>
            </div>

            {/* Dynamic visual graph simulating active hourly reading */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm space-y-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Live Platform Reader Demographics (Simulated Hourly)</span>
              
              <div className="flex items-end justify-between h-48 pt-6 border-b border-slate-100 dark:border-slate-850 px-4">
                {[
                  { hour: "08:00", value: 34 }, { hour: "10:00", value: 55 }, { hour: "12:00", value: 78 },
                  { hour: "14:00", value: 45 }, { hour: "16:00", value: 95 }, { hour: "18:00", value: 120 },
                  { hour: "20:00", value: 85 }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 group w-full">
                    {/* Visual Bar */}
                    <div
                      className="bg-emerald-500/95 dark:bg-emerald-500 hover:bg-emerald-400 w-8 sm:w-12 rounded-t-lg transition-all duration-500 relative"
                      style={{ height: `${(item.value / 120) * 100}%` }}
                    >
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-bold bg-slate-850 text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {item.value} reads
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{item.hour}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE BOOKS */}
        {activeTab === "books" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="h-5 w-5 text-emerald-600" />
                Curate Library Catalog
              </h3>
              <button
                onClick={openAddBook}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition-transform active:scale-95 flex items-center gap-1.5"
              >
                <Plus className="h-4.5 w-4.5" />
                <span>{t("addBook")}</span>
              </button>
            </div>

            {/* Catalog table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4">Cover</th>
                    <th className="p-4">Title / Author</th>
                    <th className="p-4">Lang</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Pages</th>
                    <th className="p-4">Views</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                  {books.map((book) => (
                    <tr key={book.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                      <td className="p-4">
                        <img src={book.coverImage} className="w-8 h-10 object-cover rounded shadow" alt="cover" />
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-slate-900 dark:text-white">{book.title}</div>
                        <div className="text-xs text-slate-400">{book.author}</div>
                      </td>
                      <td className="p-4 uppercase font-mono text-xs font-bold text-slate-500">{book.language}</td>
                      <td className="p-4 font-semibold text-xs text-slate-600 dark:text-slate-300">{book.category}</td>
                      <td className="p-4 font-mono text-xs">{book.pages}</td>
                      <td className="p-4 font-mono text-xs">{book.views}</td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEditBook(book)}
                            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-blue-600 transition-all"
                            title="Edit"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleBookDelete(book.id)}
                            className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/25 rounded-lg text-rose-600 transition-all"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: MANAGE AUTHORS */}
        {activeTab === "authors" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <User className="h-5 w-5 text-emerald-600" />
                Manage Authors Directory
              </h3>
              <button
                onClick={openAddAuthor}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5"
              >
                <Plus className="h-4.5 w-4.5" />
                <span>Add Author</span>
              </button>
            </div>

            {/* Author cards directory */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {authors.map((auth) => (
                <div key={auth.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 space-y-4 flex flex-col justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <img src={auth.image} className="w-10 h-10 object-cover rounded-xl" alt="avatar" />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{auth.name}</h4>
                      <span className="text-[10px] font-semibold text-slate-400">Born: {auth.birthYear}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{auth.bio}</p>
                  <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => openEditAuthor(auth)}
                      className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-blue-600 transition-all"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleAuthorDelete(auth.id)}
                      className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg text-rose-600 transition-all"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: MANAGE CATEGORIES */}
        {activeTab === "categories" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="h-5 w-5 text-emerald-600" />
                Library Categories
              </h3>
              <button
                onClick={() => {
                  setCatForm({ name: "", nameAm: "", icon: "Layers" });
                  setShowCatModal(true);
                }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5"
              >
                <Plus className="h-4.5 w-4.5" />
                <span>Add Category</span>
              </button>
            </div>

            {/* Categories list */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <div key={cat.id} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center shadow-sm">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{cat.name}</h4>
                    <span className="text-[10px] text-slate-400 font-semibold">{cat.nameAm}</span>
                  </div>
                  <button
                    onClick={() => handleCatDelete(cat.id)}
                    className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-600 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: MODERATE REVIEWS */}
        {activeTab === "reviews" && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="h-5 w-5 text-emerald-600" />
              Moderate Reader Feedback
            </h3>

            <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4">Book</th>
                    <th className="p-4">User</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4">Review comment</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                  {reviewsList.map((rev) => (
                    <tr key={rev.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/10 transition-colors">
                      <td className="p-4 font-bold text-slate-900 dark:text-white">{rev.bookTitle}</td>
                      <td className="p-4 font-semibold text-slate-600 dark:text-slate-300">{rev.username}</td>
                      <td className="p-4 font-bold text-amber-500 font-mono">{rev.rating} ★</td>
                      <td className="p-4 text-xs font-light max-w-xs truncate">"{rev.comment}"</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          rev.status === "approved"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : rev.status === "flagged"
                            ? "bg-rose-500/10 text-rose-600"
                            : "bg-amber-500/10 text-amber-600"
                        }`}>
                          {rev.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {rev.status !== "approved" && (
                            <button
                              onClick={() => handleReviewModerate(rev.id, "approved")}
                              className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-colors"
                              title="Approve"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          )}
                          {rev.status !== "flagged" && (
                            <button
                              onClick={() => handleReviewModerate(rev.id, "flagged")}
                              className="p-1.5 bg-amber-50 hover:bg-amber-100 text-amber-600 rounded-lg transition-colors"
                              title="Flag"
                            >
                              <AlertTriangle className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            onClick={() => handleReviewDelete(rev.id)}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: MANAGE USERS */}
        {activeTab === "users" && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Users className="h-5 w-5 text-emerald-600" />
              Registered User Access Control
            </h3>

            <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4">Username</th>
                    <th className="p-4">Email Address</th>
                    <th className="p-4">System Role</th>
                    <th className="p-4">Language</th>
                    <th className="p-4">Joined date</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                  {usersList.map((usr) => (
                    <tr key={usr.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/10 transition-colors">
                      <td className="p-4 font-bold text-slate-900 dark:text-white">{usr.username}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">{usr.email}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          usr.role === "admin" ? "bg-amber-500/10 text-amber-600" : "bg-blue-500/10 text-blue-600"
                        }`}>
                          {usr.role}
                        </span>
                      </td>
                      <td className="p-4 uppercase font-mono text-xs font-bold text-slate-400">{usr.language}</td>
                      <td className="p-4 text-xs font-mono text-slate-400">{new Date(usr.createdAt).toLocaleDateString()}</td>
                      <td className="p-4 text-center">
                        {usr.id !== "admin" && (
                          <button
                            onClick={() => handleUserDelete(usr.id)}
                            className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-600 rounded-lg transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ----------------------------------------------------
          MODALS POPUPS FOR CREATE / EDIT FORMS
      ---------------------------------------------------- */}

      {/* 1. Add/Edit Book Modal Drawer */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
              <h3 className="text-base font-bold text-slate-950 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="h-5 w-5 text-emerald-600" />
                {editingBook ? "Curate Book Parameters" : "Add Legally Housed Book"}
              </h3>
              <button
                onClick={() => setShowBookModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                Close
              </button>
            </div>

            {/* Scrollable form body */}
            <form onSubmit={handleBookSubmit} className="p-6 overflow-y-auto space-y-4 text-sm grow">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Titles */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Book Title (English)</label>
                  <input
                    type="text"
                    value={bookForm.title}
                    onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500 font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Amharic Title (የአማርኛ ርዕስ)</label>
                  <input
                    type="text"
                    value={bookForm.titleAm}
                    onChange={(e) => setBookForm({ ...bookForm, titleAm: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500 font-semibold"
                    required
                  />
                </div>

                {/* Author Select */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Select Author</label>
                  <select
                    value={bookForm.authorId}
                    onChange={(e) => setBookForm({ ...bookForm, authorId: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500 font-semibold"
                  >
                    {authors.map((auth) => (
                      <option key={auth.id} value={auth.id}>
                        {auth.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Category Select */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Category Theme</label>
                  <select
                    value={bookForm.categoryId}
                    onChange={(e) => setBookForm({ ...bookForm, categoryId: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500 font-semibold"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Cover & Specs */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Cover Image URL</label>
                  <input
                    type="text"
                    value={bookForm.coverImage}
                    onChange={(e) => setBookForm({ ...bookForm, coverImage: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none font-mono text-xs"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Pages count</label>
                    <input
                      type="number"
                      value={bookForm.pages}
                      onChange={(e) => setBookForm({ ...bookForm, pages: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none font-semibold"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Pub Year</label>
                    <input
                      type="number"
                      value={bookForm.publicationYear}
                      onChange={(e) => setBookForm({ ...bookForm, publicationYear: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none font-semibold"
                      required
                    />
                  </div>
                </div>

                {/* Languages & Publisher */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Language</label>
                  <select
                    value={bookForm.language}
                    onChange={(e) => setBookForm({ ...bookForm, language: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none font-semibold"
                  >
                    <option value="en">English Only</option>
                    <option value="am">Amharic Only</option>
                    <option value="bilingual">Bilingual (Both)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Publisher & ISBN</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Publisher"
                      value={bookForm.publisher}
                      onChange={(e) => setBookForm({ ...bookForm, publisher: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none text-xs"
                    />
                    <input
                      type="text"
                      placeholder="ISBN"
                      value={bookForm.ISBN}
                      onChange={(e) => setBookForm({ ...bookForm, ISBN: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none text-xs font-mono"
                    />
                  </div>
                </div>

                {/* Links */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Read Online URL (Legal Gutenberg / Archive.org)</label>
                  <input
                    type="text"
                    value={bookForm.readOnlineLink}
                    onChange={(e) => setBookForm({ ...bookForm, readOnlineLink: e.target.value })}
                    placeholder="https://www.gutenberg.org/files/..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none font-mono text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Optional Purchase URL</label>
                  <input
                    type="text"
                    value={bookForm.purchaseLink}
                    onChange={(e) => setBookForm({ ...bookForm, purchaseLink: e.target.value })}
                    placeholder="e.g. Amazon book link"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none font-mono text-xs"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Synopsis Description (English)</label>
                <textarea
                  rows={3}
                  value={bookForm.description}
                  onChange={(e) => setBookForm({ ...bookForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Synopsis Description (አማርኛ)</label>
                <textarea
                  rows={3}
                  value={bookForm.descriptionAm}
                  onChange={(e) => setBookForm({ ...bookForm, descriptionAm: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none"
                  required
                />
              </div>

              {/* License Row */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">License Type</label>
                  <input
                    type="text"
                    value={bookForm.licenseType}
                    onChange={(e) => setBookForm({ ...bookForm, licenseType: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Metadata Source</label>
                  <input
                    type="text"
                    value={bookForm.source}
                    onChange={(e) => setBookForm({ ...bookForm, source: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Availability</label>
                  <select
                    value={bookForm.availability}
                    onChange={(e) => setBookForm({ ...bookForm, availability: e.target.value as any })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none text-xs"
                  >
                    <option value="available">Legally Available (Free)</option>
                    <option value="purchase">Purchase Reference Required</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowBookModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-slate-600 hover:bg-slate-50 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
                >
                  Curate Asset
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* 2. Add/Edit Author Modal */}
      {showAuthorModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
              <h3 className="text-base font-bold text-slate-950 dark:text-white uppercase tracking-wider">
                {editingAuthor ? "Edit Author Details" : "Add Author Profile"}
              </h3>
              <button onClick={() => setShowAuthorModal(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">Close</button>
            </div>

            <form onSubmit={handleAuthorSubmit} className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Author Name (English)</label>
                  <input
                    type="text"
                    value={authorForm.name}
                    onChange={(e) => setAuthorForm({ ...authorForm, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Author Name (አማርኛ)</label>
                  <input
                    type="text"
                    value={authorForm.nameAm}
                    onChange={(e) => setAuthorForm({ ...authorForm, nameAm: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Birth Year</label>
                  <input
                    type="number"
                    value={authorForm.birthYear}
                    onChange={(e) => setAuthorForm({ ...authorForm, birthYear: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Death Year (Leave blank if alive)</label>
                  <input
                    type="text"
                    placeholder="e.g. 2003"
                    value={authorForm.deathYear}
                    onChange={(e) => setAuthorForm({ ...authorForm, deathYear: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Profile Photo URL</label>
                <input
                  type="text"
                  value={authorForm.image}
                  onChange={(e) => setAuthorForm({ ...authorForm, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none font-mono text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Biography (English)</label>
                <textarea
                  rows={3}
                  value={authorForm.bio}
                  onChange={(e) => setAuthorForm({ ...authorForm, bio: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Biography (አማርኛ)</label>
                <textarea
                  rows={3}
                  value={authorForm.bioAm}
                  onChange={(e) => setAuthorForm({ ...authorForm, bioAm: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none"
                  required
                />
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAuthorModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-slate-600 hover:bg-slate-50 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* 3. Add Category Modal */}
      {showCatModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
              <h3 className="text-sm font-bold uppercase tracking-wider">Create Category theme</h3>
              <button onClick={() => setShowCatModal(false)} className="text-slate-400 font-bold text-sm">Close</button>
            </div>

            <form onSubmit={handleCatSubmit} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Category name (English)</label>
                <input
                  type="text"
                  placeholder="e.g. Science"
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Amharic Category (የአማርኛ ስም)</label>
                <input
                  type="text"
                  placeholder="e.g. ሳይንስ"
                  value={catForm.nameAm}
                  onChange={(e) => setCatForm({ ...catForm, nameAm: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none"
                  required
                />
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCatModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-slate-600 hover:bg-slate-50 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
                >
                  Save Theme
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
