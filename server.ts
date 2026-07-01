import express, { Request, Response, NextFunction } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { LocalDb } from "./src/db/localDb.js"; // Use .js extension for ES Module resolve or standard TS compilation

// Define custom property on Request interface to store authenticated user
interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: "admin" | "user";
    email: string;
  };
}

const app = express();
const PORT = 3000;

// Body parsing middleware
app.use(express.json());

// Log incoming API requests
app.use((req, res, next) => {
  console.log(`[API REQUEST] ${req.method} ${req.url}`);
  next();
});

// Authentication middleware
function authenticate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];
  const payload = LocalDb.verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: "Invalid or expired session token." });
  }

  req.user = payload as { id: string; role: "admin" | "user"; email: string };
  next();
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  authenticate(req, res, () => {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ error: "Access denied. Administrator privileges required." });
    }
    next();
  });
}

// ----------------------------------------------------
// AUTH ENDPOINTS
// ----------------------------------------------------

app.post("/api/auth/register", (req, res) => {
  try {
    const { username, email, password, language } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: "Username, email, and password are required." });
    }
    const result = LocalDb.registerUser(username, email, password, language || "en");
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post("/api/auth/login", (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }
    const result = LocalDb.loginUser(email, password);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/api/auth/me", authenticate, (req: AuthenticatedRequest, res) => {
  try {
    const user = LocalDb.getUserById(req.user!.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ user });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/auth/password", authenticate, (req: AuthenticatedRequest, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Current and new passwords are required." });
    }
    LocalDb.changePassword(req.user!.id, currentPassword, newPassword);
    res.json({ success: true, message: "Password updated successfully." });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// BOOK ENDPOINTS
// ----------------------------------------------------

app.get("/api/books", (req, res) => {
  try {
    const { search, language, category, sort, tag } = req.query;
    const books = LocalDb.getBooks({
      search: search as string,
      language: language as string,
      category: category as string,
      sort: sort as string,
      tag: tag as string
    });
    res.json(books);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/books/:id", (req, res) => {
  try {
    const book = LocalDb.getBookById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: "Book not found." });
    }
    res.json(book);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/books", requireAdmin, (req, res) => {
  try {
    const book = LocalDb.addBook(req.body);
    res.status(201).json(book);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put("/api/books/:id", requireAdmin, (req, res) => {
  try {
    const book = LocalDb.updateBook(req.params.id, req.body);
    res.json(book);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/books/:id", requireAdmin, (req, res) => {
  try {
    const success = LocalDb.deleteBook(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Book not found." });
    }
    res.json({ success: true, message: "Book deleted successfully." });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// AUTHOR ENDPOINTS
// ----------------------------------------------------

app.get("/api/authors", (req, res) => {
  res.json(LocalDb.getAuthors());
});

app.get("/api/authors/:id", (req, res) => {
  const author = LocalDb.getAuthorById(req.params.id);
  if (!author) return res.status(404).json({ error: "Author not found" });
  res.json(author);
});

app.post("/api/authors", requireAdmin, (req, res) => {
  try {
    const author = LocalDb.addAuthor(req.body);
    res.status(201).json(author);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put("/api/authors/:id", requireAdmin, (req, res) => {
  try {
    const author = LocalDb.updateAuthor(req.params.id, req.body);
    res.json(author);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/authors/:id", requireAdmin, (req, res) => {
  try {
    const success = LocalDb.deleteAuthor(req.params.id);
    if (!success) return res.status(404).json({ error: "Author not found" });
    res.json({ success: true, message: "Author deleted successfully." });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// CATEGORY ENDPOINTS
// ----------------------------------------------------

app.get("/api/categories", (req, res) => {
  res.json(LocalDb.getCategories());
});

app.post("/api/categories", requireAdmin, (req, res) => {
  try {
    const cat = LocalDb.addCategory(req.body);
    res.status(201).json(cat);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/categories/:id", requireAdmin, (req, res) => {
  try {
    const success = LocalDb.deleteCategory(req.params.id);
    if (!success) return res.status(404).json({ error: "Category not found" });
    res.json({ success: true, message: "Category deleted successfully." });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// REVIEWS ENDPOINTS
// ----------------------------------------------------

app.get("/api/books/:id/reviews", (req, res) => {
  res.json(LocalDb.getReviewsForBook(req.params.id));
});

app.post("/api/books/:id/reviews", authenticate, (req: AuthenticatedRequest, res) => {
  try {
    const { rating, comment } = req.body;
    if (rating === undefined || rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Rating must be between 1 and 5." });
    }
    // Retrieve username from user DB
    const user = LocalDb.getUserById(req.user!.id);
    const username = user ? user.username : "Anonymous";

    const review = LocalDb.addReview(req.params.id, req.user!.id, username, rating, comment || "");
    res.status(201).json(review);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/api/admin/reviews", requireAdmin, (req, res) => {
  res.json(LocalDb.getAllReviewsAdmin());
});

app.put("/api/admin/reviews/:id", requireAdmin, (req, res) => {
  try {
    const { status } = req.body;
    if (!["approved", "pending", "flagged"].includes(status)) {
      return res.status(400).json({ error: "Invalid status." });
    }
    const success = LocalDb.updateReviewStatus(req.params.id, status);
    if (!success) return res.status(404).json({ error: "Review not found" });
    res.json({ success: true, message: `Review status updated to ${status}.` });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/admin/reviews/:id", requireAdmin, (req, res) => {
  try {
    const success = LocalDb.deleteReview(req.params.id);
    if (!success) return res.status(404).json({ error: "Review not found" });
    res.json({ success: true, message: "Review deleted successfully." });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// FAVORITES ENDPOINTS
// ----------------------------------------------------

app.get("/api/favorites", authenticate, (req: AuthenticatedRequest, res) => {
  res.json(LocalDb.getFavoritesForUser(req.user!.id));
});

app.post("/api/favorites/toggle", authenticate, (req: AuthenticatedRequest, res) => {
  try {
    const { bookId } = req.body;
    if (!bookId) return res.status(400).json({ error: "bookId is required." });
    const isFavorite = LocalDb.toggleFavorite(req.user!.id, bookId);
    res.json({ isFavorite });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// READING HISTORY & PROGRESS ENDPOINTS
// ----------------------------------------------------

app.get("/api/history", authenticate, (req: AuthenticatedRequest, res) => {
  res.json(LocalDb.getReadingHistory(req.user!.id));
});

app.post("/api/history/progress", authenticate, (req: AuthenticatedRequest, res) => {
  try {
    const { bookId, currentPage } = req.body;
    if (!bookId || currentPage === undefined) {
      return res.status(400).json({ error: "bookId and currentPage are required." });
    }
    const progress = LocalDb.updateReadingProgress(req.user!.id, bookId, Number(currentPage));
    res.json(progress);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// BOOKMARKS ENDPOINTS
// ----------------------------------------------------

app.get("/api/bookmarks/:bookId", authenticate, (req: AuthenticatedRequest, res) => {
  res.json(LocalDb.getBookmarks(req.user!.id, req.params.bookId));
});

app.post("/api/bookmarks", authenticate, (req: AuthenticatedRequest, res) => {
  try {
    const { bookId, page, note } = req.body;
    if (!bookId || page === undefined) {
      return res.status(400).json({ error: "bookId and page are required." });
    }
    const bookmark = LocalDb.addBookmark(req.user!.id, bookId, Number(page), note || "");
    res.status(201).json(bookmark);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/api/bookmarks/:id", authenticate, (req: AuthenticatedRequest, res) => {
  try {
    const success = LocalDb.deleteBookmark(req.user!.id, req.params.id);
    if (!success) return res.status(404).json({ error: "Bookmark not found or unauthorized" });
    res.json({ success: true, message: "Bookmark deleted." });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// READING GOALS ENDPOINTS
// ----------------------------------------------------

app.get("/api/goals/:year", authenticate, (req: AuthenticatedRequest, res) => {
  res.json(LocalDb.getReadingGoal(req.user!.id, Number(req.params.year)));
});

app.post("/api/goals", authenticate, (req: AuthenticatedRequest, res) => {
  try {
    const { year, targetBooks } = req.body;
    if (!year || targetBooks === undefined) {
      return res.status(400).json({ error: "year and targetBooks are required." });
    }
    const goal = LocalDb.updateReadingGoal(req.user!.id, Number(year), Number(targetBooks));
    res.json(goal);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// ----------------------------------------------------
// ADMIN USERS & ANALYTICS
// ----------------------------------------------------

app.get("/api/admin/users", requireAdmin, (req, res) => {
  res.json(LocalDb.getUsersAdmin());
});

app.delete("/api/admin/users/:id", requireAdmin, (req, res) => {
  try {
    const success = LocalDb.deleteUserAdmin(req.params.id);
    if (!success) return res.status(404).json({ error: "User not found" });
    res.json({ success: true, message: "User deleted successfully." });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/api/admin/analytics", requireAdmin, (req, res) => {
  res.json(LocalDb.getAdminAnalytics());
});

// ----------------------------------------------------
// VITE DEV SERVER AND PRODUCTION SERVING MIDDLEWARE
// ----------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is booted! Directing traffic on http://localhost:${PORT}`);
  });
}

startServer();
