import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { AnimatePresence, motion } from "motion/react";

// Page modules
import LandingPage from "./pages/LandingPage";
import BrowsePage from "./pages/BrowsePage";
import BookDetailPage from "./pages/BookDetailPage";
import AuthorsPage from "./pages/AuthorsPage";
import AuthPage from "./pages/AuthPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
        <Route path="/browse" element={<PageWrapper><BrowsePage /></PageWrapper>} />
        <Route path="/book/:id" element={<PageWrapper><BookDetailPage /></PageWrapper>} />
        <Route path="/authors" element={<PageWrapper><AuthorsPage /></PageWrapper>} />
        <Route path="/auth" element={<PageWrapper><AuthPage /></PageWrapper>} />
        <Route path="/profile" element={<PageWrapper><ProfilePage /></PageWrapper>} />
        <Route path="/admin" element={<PageWrapper><AdminPage /></PageWrapper>} />
        <Route
          path="*"
          element={
            <PageWrapper>
              <div className="max-w-md mx-auto py-24 text-center space-y-4 text-dark-text">
                <h2 className="text-4xl font-serif font-bold text-white">404</h2>
                <p className="text-dark-muted">Page not found.</p>
              </div>
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-dark-bg text-dark-text font-sans transition-colors duration-200">
          <Navbar />
          <main className="grow flex flex-col">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </HashRouter>
    </AppProvider>
  );
}
