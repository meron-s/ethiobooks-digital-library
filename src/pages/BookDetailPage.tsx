import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useApp, Book, Bookmark } from "../context/AppContext";
import {
  Star, Heart, BookOpen, Share2, Download, Bookmark as BmkIcon,
  Calendar, BookOpenCheck, Shield, ChevronLeft, Plus, Trash2, Send,
  Maximize, Minimize, Settings, Type, Moon, Sun, Clock, ChevronRight
} from "lucide-react";
import { motion } from "motion/react";

// Simulated book chapters dataset for immersive reader experience
const SIMULATED_BOOK_CONTENTS: Record<string, {
  chapters: { title: string; content: string[] }[]
}> = {
  "fikir-eske-mekabir": {
    chapters: [
      {
        title: "ምዕራፍ ፩ - የልጅነት ትዝታ",
        content: [
          "በአሮጌው ዘመን በኢትዮጵያ ምድር፣ በባላባቶችና በሹማምንቶች አገዛዝ ሥር፣ የሰዎች ሕይወት እንደ ማዕበል ሞገድ ይናወጥ ነበር። የአካባቢው መልክዓ ምድር ውብ በሆኑ ተራራዎችና ሸለቆዎች የተከበበ ቢሆንም፣ የሰዎች ልብ ግን በክፍልና በመደብ ልዩነት የታጠረ ነበር።",
          "ፈንታዬ ወጣትና ተስፋ የሞላበት ልብ የነበረው ቢሆንም፣ ማኅበራዊው ሥርዓት በእርሱና በወይዘሮ ሴብላ መካከል ታላቅ ግንብ ፈጥሮ ነበር። የፍቅራቸው መጀመሪያ ግን እጅግ ጸጥተኛ በሆነ ምሽት፣ በገጠሪቱ ኢትዮጵያ ጽጌሬዳዎች መካከል።",
          "ያ ትዝታ እስከ ዛሬ ድረስ በልቤ ውስጥ እንደ እሳት ይቃጠላል። ፍቅር በመቃብር ላይ የሚጸና መሆኑን ያየሁበት ያ አስደናቂ ታሪክ እነሆ ይጀምራል።"
        ]
      },
      {
        title: "ምዕራፍ ፪ - የማይታለፈው ገደል",
        content: [
          "ባላባቱ አቶ በዛብህ የሴብላን ፍቅር በሰሙ ጊዜ ልባቸው በቁጣ ነደደ። 'እንዴት ከአገልጋይ ልጅ ጋር ትጋባለች?' የሚለው ጥያቄ በቤተሰቡ ውስጥ ትልቅ ውዝግብ ፈጠረ።",
          "ፈንታዬ ግን ተስፋ አልቆረጠም ነበር። ሌሊት በከዋክብት በታጀበ ሰማይ ሥር፣ ድብቅ ደብዳቤዎችን ወደ ሴብላ በመላክ ፍቅሩን ይገልጽላት ነበር።",
          "ፍቅር ግን ከደኅንነት በላይ ኃይለኛ ነበረ። ሁለቱም ከዚህ ጠባብ ዓለም ለማምለጥና አዲስ የነፃነት አገር ለመመሥረት ወሰኑ። ነገር ግን ዕጣ ፈንታቸው ሌላ መንገድ አዘጋጅቶላቸው ነበር።"
        ]
      },
      {
        title: "ምዕራፍ ፫ - ፍቅር እስከ መቃብር",
        content: [
          "ታሪኩ በአሳዛኝ ሁኔታ ሲጠናቀቅ፣ የሁለቱ ወጣቶች ታሪክ በኢትዮጵያ ወጣቶች ልብ ውስጥ ለዘላለም ተቀርጾ ቀረ።",
          "ምንም እንኳን መቃብራቸው ጎን ለጎን ቢሆንም፣ ታሪካቸው ግን ከመቃብር በላይ ሕያው ሆኖ ይኖራል። ፍቅር እስከ መቃብር!"
        ]
      }
    ]
  },
  "esat-woy-abebe": {
    chapters: [
      {
        title: "ክፍል ፩ - የእሳትና አበባ ፍልስፍና",
        content: [
          "እሳት ወይስ አበባ? ሕይወት በሁለቱ መካከል ያለች ቅጽበታዊ ሥርዓት ናት።",
          "ሎሬት ጸጋዬ ገብረ መድኅን በብዕራቸው የሰሙትንና ያዩትን ጥልቅ የሰው ልጅ ሕመም፣ የኢትዮጵያን ጥንታዊ ሥልጣኔና ኩራት፣ እንዲሁም የተፈጥሮን ውበት ያንጸባርቃሉ።",
          "እሳት ያቃጥላል፣ ያጠራል፣ አዲስ ሕይወት ይፈጥራል። አበባ ደግሞ ያብባል፣ መዓዛ ይረጫል፣ ውበትን ይሰጣል። በአማርኛ ግጥም ታሪክ ውስጥ ይህ መድብል ታላቅ መንፈሳዊ ጉዞን ያሳያል።"
        ]
      },
      {
        title: "ክፍል ፪ - የጥንት አባቶች ድምፅ",
        content: [
          "ከአክሱምና ከላሊበላ ድንጋዮች በታች የሚሰማው ድምፅ የነፃነትና የጀግንነት ታሪክ ነው።",
          "ጸጋዬ በቃላት ሸራ ላይ የኢትዮጵያን ታሪክ ይሥላል። የእያንዳንዱ ግጥም መስመር እንደ እሳታማ ቀስት ወደ አንባቢው ልብ ይወረወራል።"
        ]
      }
    ]
  },
  "pride-and-prejudice": {
    chapters: [
      {
        title: "Chapter 1 - A Truth Universally Acknowledged",
        content: [
          "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
          "However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.",
          "\"My dear Mr. Bennet,\" said his lady to him one day, \"have you heard that Netherfield Park is let at last?\""
        ]
      },
      {
        title: "Chapter 2 - Introducing Mr. Bingley",
        content: [
          "Mr. Bennet was among the earliest of those who waited on Mr. Bingley. He had always intended to visit him, though to the last always assuring his wife that he should not go; and till the evening after the visit was paid she had no knowledge of it.",
          "The astonishment of the ladies was just what he wished; that of Mrs. Bennet perhaps surpassing the rest; though, when the first tumult of joy was over, she began to declare that it was what she had expected all the while."
        ]
      },
      {
        title: "Chapter 3 - The Assembly Ball",
        content: [
          "Elizabeth Bennet held Darcy in strong dislike since he refused to dance with her at the assembly ball. He was looked at with great admiration for about half the evening, till his manners gave a disgust which turned the tide of his popularity.",
          "Mr. Darcy danced only once with Mrs. Hurst and once with Miss Bingley, and declined being introduced to any other lady in the room."
        ]
      }
    ]
  }
};

const getSimulatedBookContent = (book: Book) => {
  if (SIMULATED_BOOK_CONTENTS[book.id]) {
    return SIMULATED_BOOK_CONTENTS[book.id];
  }
  
  // Dynamic generation fallback
  const titleAm = book.titleAm || book.title;
  const desc = book.description;
  const descAm = book.descriptionAm || desc;
  
  return {
    chapters: [
      {
        title: book.language === "am" ? "ምዕራፍ ፩ - መግቢያ" : "Chapter 1 - Introduction",
        content: [
          book.language === "am" 
            ? `እንኳን ወደ "${titleAm}" ዲጂታል የንባብ ገጽ በደህና መጡ። ይህ መጽሐፍ በታዋቂው ደራሲ ${book.author} የተዘጋጀ ሲሆን፣ ታላቅ የንባብ ልምድን ያበረክታል።`
            : `Welcome to the digital reading experience of "${book.title}". This literary masterpiece by ${book.author} offers an immersive reading journey.`,
          desc,
          book.language === "am"
            ? "ይህ መጀመሪያው ምዕራፍ የአንባቢዎችን ቀልብ ለመሳብ የተደረገ ጥልቅ ማብራሪያ ነው። ታሪኩን ለመቀጠል ወደ ቀጣዩ ምዕራፍ ይሂዱ።"
            : "This opening chapter sets the stage for a compelling literary narrative. Please navigate to the next chapters to discover the full story."
        ]
      },
      {
        title: book.language === "am" ? "ምዕራፍ ፪ - ዋናው ታሪክ" : "Chapter 2 - Rising Action",
        content: [
          book.language === "am" 
            ? "በዚህ ክፍል ውስጥ የታሪኩ ቁልፍ ገጸ-ባህሪያት በዝርዝር ይተዋወቃሉ። የታሪኩ ግጭት እና ውጥረት እየጨመረ ይሄዳል።"
            : "In this section, the central plot thickens as characters interact with their environment and face early challenges.",
          book.language === "am" ? descAm : desc,
          book.language === "am"
            ? "የሰዎች ሕይወት ውጣ ውረድ፣ በስሜትና በእምነት መካከል ያለ ፍልሚያ በዚህ ክፍል በዝርዝር ተቀምጧል።"
            : "The complexities of human nature, conflict, and personal journeys are analyzed in great depth throughout these lines."
        ]
      },
      {
        title: book.language === "am" ? "ምዕራፍ ፫ - ማጠቃለያ" : "Chapter 3 - Resolution",
        content: [
          book.language === "am"
            ? "የታሪኩ ማጠቃለያ ፍጻሜ ይኸው ነው። ሁሉም የሕይወት እንቆቅልሾች ይፈታሉ፣ ቁም ነገሩም ለአንባቢያን ግልጽ ይደረጋል።"
            : "The resolution brings closure to the narrative threads, delivering a memorable lesson to readers.",
          book.language === "am"
            ? `ስለ "${titleAm}" ያሎትን አስተያየት በግምገማው ገጽ ላይ እንዲያስቀምጡ በትህትና እንጠይቃለን። መልካም ንባብ!`
            : `We kindly encourage you to leave your thoughts and feedback in the review section of "${book.title}". Happy reading!`
        ]
      }
    ]
  };
};

export default function BookDetailPage() {
  const id = useParams<{ id: string }>().id;
  const navigate = useNavigate();
  const {
    t, language, user, fetchBookById, toggleFavorite, favorites, fetchFavorites,
    updateReadingProgress, readingHistory, fetchReadingHistory,
    bookmarks, fetchBookmarks, addBookmark, deleteBookmark,
    bookReviews, fetchReviewsForBook, addReview, showToast
  } = useApp();

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Reader state
  const [readingMode, setReadingMode] = useState(false);
  const [readerPage, setReaderPage] = useState(1);
  
  // Custom e-Reader states
  const [readerViewMode, setReaderViewMode] = useState<"interactive" | "original">("interactive");
  const [readerTheme, setReaderTheme] = useState<"light" | "dark" | "sepia">("dark");
  const [readerFontSize, setReaderFontSize] = useState<"sm" | "base" | "lg" | "xl" | "2xl" | "3xl">("xl");
  const [readerFontFamily, setReaderFontFamily] = useState<"serif" | "sans" | "mono">("serif");
  const [readerChapter, setReaderChapter] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const readerContainerRef = React.useRef<HTMLDivElement>(null);

  // User Actions Forms State
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentProgressPage, setCurrentProgressPage] = useState<number>(0);
  const [bookmarkPage, setBookmarkPage] = useState<number>(1);
  const [bookmarkNote, setBookmarkNote] = useState("");
  const [showBookmarkForm, setShowBookmarkForm] = useState(false);

  // Review states
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [reviewError, setReviewError] = useState("");

  // Citation downloader trigger
  const [citationFormat, setCitationFormat] = useState<"APA" | "MLA" | "Chicago">("APA");
  const [showCitation, setShowCitation] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!readerContainerRef.current) return;
    if (!document.fullscreenElement) {
      readerContainerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.error(err);
      });
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    loadBookDetails();
  }, [id]);

  useEffect(() => {
    if (user && book) {
      // Sync favorites
      setIsFavorite(favorites.some(f => f.id === book.id));

      // Sync page progress
      const hist = readingHistory.find(h => h.bookId === book.id);
      if (hist) {
        setCurrentProgressPage(hist.currentPage);
        setReaderPage(hist.currentPage || 1);
        // Estimate chapter index from progress
        const simulated = getSimulatedBookContent(book);
        const ratio = hist.currentPage / book.pages;
        const chapIndex = Math.min(simulated.chapters.length - 1, Math.max(0, Math.floor(ratio * simulated.chapters.length)));
        setReaderChapter(chapIndex);
      }
    }
  }, [favorites, readingHistory, book, user]);

  const loadBookDetails = async () => {
    setLoading(true);
    try {
      if (!id) return;
      const b = await fetchBookById(id);
      setBook(b);
      await fetchReviewsForBook(id);
      if (user) {
        await fetchFavorites();
        await fetchReadingHistory();
        await fetchBookmarks(id);
      }
    } catch (e: any) {
      setError(e.message || "Failed to load book.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      navigate("/auth");
      return;
    }
    if (!book) return;
    try {
      const state = await toggleFavorite(book.id);
      setIsFavorite(state);
    } catch (e: any) {
      showToast(e.message, "error");
    }
  };

  const handleSaveProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!book) return;
    try {
      await updateReadingProgress(book.id, currentProgressPage);
      showToast("Reading progress updated successfully!", "success");
    } catch (e: any) {
      showToast(e.message, "error");
    }
  };

  const handleAddBookmark = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!book) return;
    try {
      await addBookmark(book.id, bookmarkPage, bookmarkNote);
      setBookmarkNote("");
      setShowBookmarkForm(false);
    } catch (e: any) {
      showToast(e.message, "error");
    }
  };

  const handleDeleteBookmark = async (bmkId: string) => {
    if (!book) return;
    try {
      await deleteBookmark(bmkId, book.id);
    } catch (e: any) {
      showToast(e.message, "error");
    }
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!book) return;
    setReviewSuccess("");
    setReviewError("");
    try {
      await addReview(book.id, reviewRating, reviewComment);
      setReviewSuccess("Review submitted successfully!");
      setReviewComment("");
      setReviewRating(5);
    } catch (e: any) {
      setReviewError(e.message);
    }
  };

  // Citation generator
  const getCitationText = () => {
    if (!book) return "";
    const year = book.publicationYear;
    const author = book.author;
    const title = book.title;
    const publisher = book.publisher || "EthioBooks Digital Press";

    if (citationFormat === "APA") {
      return `${author}. (${year}). ${title}. ${publisher}.`;
    } else if (citationFormat === "MLA") {
      return `${author}. "${title}." ${publisher}, ${year}.`;
    } else {
      return `${author}. ${title}. (${publisher}, ${year}).`;
    }
  };

  const downloadCitationFile = () => {
    const text = getCitationText();
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${book?.id}-citation.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast("Citation citation.txt downloaded!", "success");
  };

  const shareBookLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("Book link copied to clipboard!", "success");
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 animate-pulse space-y-8 bg-dark-bg">
        <div className="h-6 bg-[#16181d] rounded w-1/4" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="aspect-[3/4] bg-[#16181d] rounded-2xl" />
          <div className="md:col-span-2 space-y-4">
            <div className="h-8 bg-[#16181d] rounded w-3/4" />
            <div className="h-4 bg-[#16181d] rounded w-1/3" />
            <div className="h-24 bg-[#16181d] rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4 bg-dark-bg text-dark-text">
        <h2 className="text-xl font-serif font-bold text-rose-500">Error</h2>
        <p className="text-dark-muted">{error || "Book not found."}</p>
        <Link to="/browse" className="inline-block px-5 py-2.5 bg-gold text-slate-950 font-bold rounded-xl hover:bg-gold-hover shadow-md shadow-gold/10">
          Back to Browse
        </Link>
      </div>
    );
  }

  const bookTitle = language === "am" ? book.titleAm : book.title;
  const bookDesc = language === "am" ? book.descriptionAm : book.description;
  const authorName = language === "am" ? (book.author === "Haddis Alemayehu" ? "ሀዲስ አለማየሁ" : book.author === "Tsegaye Gabre-Medhin" ? "ጸጋዬ ገብረ መድኅን" : book.author) : book.author;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 bg-dark-bg text-dark-text">
      {/* 1. Back button */}
      <div>
        <Link
          to="/browse"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-dark-muted hover:text-white transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Browse
        </Link>
      </div>

      {/* 2. Primary Book Details Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Book cover (col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="relative aspect-[3/4] bg-[#0a0a0b] rounded-3xl overflow-hidden border border-dark-border shadow-2xl group">
            <img
              src={book.coverImage}
              alt={book.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400";
              }}
            />
            {book.language === "bilingual" && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-gold text-slate-950 text-xs font-bold rounded-lg uppercase shadow-lg shadow-gold/10">
                Bilingual
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3">
            {/* Read online triggers reading container */}
            {book.availability === "available" ? (
              <button
                onClick={() => setReadingMode(true)}
                className="w-full py-3.5 px-6 rounded-2xl bg-gold hover:bg-gold-hover text-slate-950 font-bold shadow-lg shadow-gold/10 hover:shadow-gold/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="h-5 w-5" />
                <span>{t("readOnline")}</span>
              </button>
            ) : (
              <a
                href={book.purchaseLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#16181d] text-white hover:bg-slate-800 hover:scale-[1.01] font-bold shadow-lg border border-dark-border transition-all text-center flex items-center justify-center gap-2"
              >
                <BookOpenCheck className="h-5 w-5 text-gold" />
                <span>{t("purchaseCopy")}</span>
              </a>
            )}

            {/* Sub action row */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={handleToggleFavorite}
                className={`py-2.5 px-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isFavorite
                    ? "border-rose-950 bg-rose-950/20 text-rose-400"
                    : "border-dark-border bg-[#16181d]/40 hover:bg-[#16181d] text-dark-text"
                }`}
                title="Add to Favorites"
              >
                <Heart className={`h-5 w-5 ${isFavorite ? "fill-rose-500 text-rose-500" : ""}`} />
                <span className="text-[10px] font-bold">Favorite</span>
              </button>

              <button
                onClick={shareBookLink}
                className="py-2.5 px-3 rounded-xl border border-dark-border bg-[#16181d]/40 hover:bg-[#16181d] text-dark-text flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title="Share book"
              >
                <Share2 className="h-5 w-5 text-gold" />
                <span className="text-[10px] font-bold">Share</span>
              </button>

              <button
                onClick={() => setShowCitation(!showCitation)}
                className="py-2.5 px-3 rounded-xl border border-dark-border bg-[#16181d]/40 hover:bg-[#16181d] text-dark-text flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title="Download Citation"
              >
                <Download className="h-5 w-5 text-gold" />
                <span className="text-[10px] font-bold">Citation</span>
              </button>
            </div>
          </div>

          {/* Citation Panel drawer if opened */}
          {showCitation && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-[#16181d] border border-dark-border space-y-3 shadow-inner"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-dark-muted uppercase tracking-wider">Academic Citation</span>
                <div className="flex gap-1.5 text-[10px] font-bold">
                  {(["APA", "MLA", "Chicago"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setCitationFormat(fmt)}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        citationFormat === fmt
                          ? "bg-gold text-slate-950"
                          : "bg-dark-bg text-dark-text border border-dark-border"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs font-mono select-all bg-dark-bg p-2.5 rounded-lg border border-dark-border text-dark-text">
                {getCitationText()}
              </p>
              <button
                onClick={downloadCitationFile}
                className="w-full py-1.5 bg-dark-bg hover:bg-dark-card border border-dark-border text-dark-text rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="h-3 w-3 text-gold" />
                <span>Save Citation File</span>
              </button>
            </motion.div>
          )}
        </div>

        {/* Book core metadata and summaries (col-span-8) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Header Metadata */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-gold">
              <span className="px-2.5 py-1 rounded bg-gold-light border border-gold-border uppercase tracking-wider">
                {book.category}
              </span>
              <span className="px-2.5 py-1 rounded bg-[#16181d] border border-dark-border text-dark-text uppercase tracking-wider">
                {book.language === "am" ? "አማርኛ" : book.language === "en" ? "English" : "Amharic & English"}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              {bookTitle}
            </h1>

            <p className="text-lg text-dark-muted">
              {t("by")} <Link to={`/authors`} className="text-gold hover:underline font-semibold">{authorName}</Link>
            </p>

            <div className="flex items-center gap-3">
              <div className="flex items-center text-gold">
                <Star className="h-5 w-5 fill-gold" />
              </div>
              <span className="text-sm font-bold text-white">
                {book.rating || "5.0"}
              </span>
              <span className="text-xs text-dark-muted font-mono">
                ({book.reviewCount} readers ratings)
              </span>
            </div>
          </div>

          <hr className="border-dark-border" />

          {/* Book description block */}
          <div className="space-y-2">
            <h3 className="text-lg font-serif font-bold text-white">Synopsis</h3>
            <p className="text-sm leading-relaxed text-dark-text font-light select-text">
              {bookDesc}
            </p>
          </div>

          {/* Core Specifications Table */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-dark-card border border-dark-border">
            <div>
              <div className="text-[10px] font-mono font-bold text-dark-muted uppercase tracking-wider">{t("pages")}</div>
              <div className="text-sm font-bold text-white mt-1">{book.pages} pgs</div>
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-dark-muted uppercase tracking-wider">{t("publicationYear")}</div>
              <div className="text-sm font-bold text-white mt-1">{book.publicationYear}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-dark-muted uppercase tracking-wider">{t("publisher")}</div>
              <div className="text-sm font-bold text-white mt-1 line-clamp-1">{book.publisher}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-dark-muted uppercase tracking-wider">{t("isbn")}</div>
              <div className="text-sm font-bold text-white mt-1 font-mono">{book.ISBN || "N/A"}</div>
            </div>
          </div>

          {/* Meta License & source references */}
          <div className="p-4 rounded-xl border border-dark-border bg-[#16181d]/30 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 text-dark-muted">
              <Shield className="h-4 w-4 text-gold" />
              <span className="font-mono font-bold text-dark-muted uppercase tracking-wider text-[10px]">{t("license")}:</span>
              <span className="text-dark-text font-medium">{book.licenseType}</span>
            </div>
            <div className="flex items-center gap-1.5 text-dark-muted">
              <BookOpenCheck className="h-4 w-4 text-gold" />
              <span className="font-mono font-bold text-dark-muted uppercase tracking-wider text-[10px]">{t("source")}:</span>
              <span className="text-dark-text font-medium">{book.source}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-dark-muted uppercase tracking-wider mr-1">Tags:</span>
            {book.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded bg-[#16181d] text-dark-text border border-dark-border text-xs font-semibold"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* 3. Reading Progress & Bookmarks (Only if Logged In) */}
          {user && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-dark-border">
              {/* Progress Update form */}
              <div className="p-5 rounded-2xl bg-dark-card border border-dark-border space-y-4">
                <h3 className="text-sm font-serif font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <BookOpenCheck className="h-4 w-4 text-gold" />
                  {t("readingProgress")}
                </h3>
                <form onSubmit={handleSaveProgress} className="space-y-3">
                  <div>
                    <label className="block text-xs text-dark-muted mb-1 font-mono">
                      Current page read (max {book.pages})
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max={book.pages}
                        value={currentProgressPage}
                        onChange={(e) => setCurrentProgressPage(Number(e.target.value))}
                        className="px-3 py-1.5 rounded-lg border border-dark-border bg-[#16181d] text-white focus:outline-none w-28 text-sm font-semibold"
                      />
                      <span className="text-dark-muted text-xs">/ {book.pages} pages</span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-gold hover:bg-gold-hover text-slate-950 font-bold text-xs shadow-sm cursor-pointer"
                  >
                    {t("saveProgress")}
                  </button>
                </form>
              </div>

              {/* Bookmarks manager */}
              <div className="p-5 rounded-2xl bg-dark-card border border-dark-border space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-serif font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <BmkIcon className="h-4 w-4 text-gold" />
                    {t("bookmarks")}
                  </h3>
                  <button
                    onClick={() => setShowBookmarkForm(!showBookmarkForm)}
                    className="p-1 rounded bg-[#16181d] border border-dark-border text-dark-text hover:text-white cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* New bookmark popup inline */}
                {showBookmarkForm && (
                  <form onSubmit={handleAddBookmark} className="space-y-3 p-3 rounded-xl bg-[#16181d] border border-dark-border">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-1">
                        <label className="block text-[10px] text-dark-muted mb-1">{t("pageNumber")}</label>
                        <input
                          type="number"
                          min="1"
                          max={book.pages}
                          value={bookmarkPage}
                          onChange={(e) => setBookmarkPage(Number(e.target.value))}
                          className="px-2 py-1.5 rounded bg-dark-bg border border-dark-border text-xs w-full font-bold focus:outline-none text-white"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-[10px] text-dark-muted mb-1">Note</label>
                        <input
                          type="text"
                          placeholder={t("bookmarkNote")}
                          value={bookmarkNote}
                          onChange={(e) => setBookmarkNote(e.target.value)}
                          className="px-2 py-1.5 rounded bg-dark-bg border border-dark-border text-xs w-full focus:outline-none text-white"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => setShowBookmarkForm(false)}
                        className="px-2.5 py-1 rounded bg-dark-bg hover:bg-dark-card border border-dark-border text-[10px] font-bold text-white"
                      >
                        {t("cancel")}
                      </button>
                      <button
                        type="submit"
                        className="px-2.5 py-1 bg-gold text-slate-950 rounded text-[10px] font-bold hover:bg-gold-hover"
                      >
                        {t("submit")}
                      </button>
                    </div>
                  </form>
                )}

                {/* Bookmark items list */}
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {bookmarks.length > 0 ? (
                    bookmarks.map((bmk) => (
                      <div key={bmk.id} className="flex items-center justify-between p-2 rounded-lg bg-[#16181d] border border-dark-border">
                        <div>
                          <div className="text-xs font-bold text-white">
                            Page {bmk.page}
                          </div>
                          {bmk.note && (
                            <p className="text-[10px] text-dark-muted mt-0.5 italic">
                              "{bmk.note}"
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => handleDeleteBookmark(bmk.id)}
                          className="p-1 hover:text-rose-500 text-dark-muted transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-dark-muted italic">No bookmarks recorded for this book yet.</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. Embedded PDF Legal Reader Container (Full-screen Drawer modal) */}
      {readingMode && book.availability === "available" && (() => {
        const simulated = getSimulatedBookContent(book);
        const currentChapObj = simulated.chapters[readerChapter] || simulated.chapters[0];
        
        // Calculate reading metrics
        const totalWords = currentChapObj.content.join(" ").split(" ").length;
        const readTimeLeft = Math.ceil(totalWords / 180); // 180 words per minute average
        const progressPercentage = Math.round(((readerChapter + 1) / simulated.chapters.length) * 100);

        // Styling based on active theme
        let themeClasses = "bg-[#121214] text-slate-300 border-zinc-800";
        let textStyle = "text-slate-300";
        if (readerTheme === "light") {
          themeClasses = "bg-[#FDFBF7] text-[#2C3E50] border-[#EADFC9]";
          textStyle = "text-[#2D3748]";
        } else if (readerTheme === "sepia") {
          themeClasses = "bg-[#F4ECD8] text-[#433422] border-[#DCC395]";
          textStyle = "text-[#4A3728]";
        }

        // Font sizes
        const sizeClasses = {
          sm: "text-sm",
          base: "text-base",
          lg: "text-lg",
          xl: "text-xl",
          "2xl": "text-2xl",
          "3xl": "text-3xl"
        }[readerFontSize];

        // Font families
        const fontClasses = {
          serif: "font-serif leading-relaxed",
          sans: "font-sans leading-relaxed",
          mono: "font-mono leading-loose"
        }[readerFontFamily];

        const handleNextChapter = () => {
          if (readerChapter < simulated.chapters.length - 1) {
            const nextChap = readerChapter + 1;
            setReaderChapter(nextChap);
            // Auto save progress
            const estPage = Math.min(book.pages, Math.round((nextChap / simulated.chapters.length) * book.pages));
            setCurrentProgressPage(estPage);
            updateReadingProgress(book.id, estPage).catch(() => {});
          } else {
            showToast("You've reached the end of the book! Excellent job!", "success");
          }
        };

        const handlePrevChapter = () => {
          if (readerChapter > 0) {
            const prevChap = readerChapter - 1;
            setReaderChapter(prevChap);
            // Auto save progress
            const estPage = Math.max(1, Math.round((prevChap / simulated.chapters.length) * book.pages));
            setCurrentProgressPage(estPage);
            updateReadingProgress(book.id, estPage).catch(() => {});
          }
        };

        const handleReaderBookmark = () => {
          const estPage = Math.min(book.pages, Math.round(((readerChapter + 1) / simulated.chapters.length) * book.pages));
          addBookmark(book.id, estPage, `Bookmark in Chapter ${readerChapter + 1}`).then(() => {
            showToast(`Bookmarked Chapter ${readerChapter + 1}!`, "success");
          }).catch(err => {
            showToast(err.message, "error");
          });
        };

        return (
          <div 
            ref={readerContainerRef}
            className={`fixed inset-0 z-50 flex flex-col transition-colors duration-300 ${themeClasses}`}
          >
            {/* Reader top action bar */}
            <div className={`h-16 border-b px-6 flex items-center justify-between shrink-0 ${readerTheme === 'dark' ? 'bg-[#18181c] border-zinc-800' : 'bg-white border-zinc-200'} shadow-md`}>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setReadingMode(false)}
                  className={`p-2 rounded-xl transition-all border ${readerTheme === 'dark' ? 'hover:bg-zinc-800 border-zinc-800 text-white' : 'hover:bg-zinc-100 border-zinc-200 text-slate-800'} cursor-pointer`}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="hidden md:block">
                  <h4 className="text-sm font-serif font-bold truncate max-w-xs">{bookTitle}</h4>
                  <p className="text-[10px] opacity-60 mt-0.5">{authorName}</p>
                </div>
              </div>

              {/* View mode toggle switcher tab */}
              <div className={`flex p-1 rounded-xl ${readerTheme === 'dark' ? 'bg-zinc-900 border border-zinc-800' : 'bg-zinc-100 border border-zinc-200'}`}>
                <button
                  onClick={() => setReaderViewMode("interactive")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    readerViewMode === "interactive"
                      ? "bg-gold text-slate-950 shadow-md"
                      : "opacity-60 hover:opacity-100 text-current"
                  }`}
                >
                  ⚡ Interactive
                </button>
                <button
                  onClick={() => setReaderViewMode("original")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    readerViewMode === "original"
                      ? "bg-gold text-slate-950 shadow-md"
                      : "opacity-60 hover:opacity-100 text-current"
                  }`}
                >
                  📄 Document View
                </button>
              </div>

              {/* Reader customization and controls */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Fullscreen Button */}
                <button
                  onClick={toggleFullscreen}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${readerTheme === 'dark' ? 'hover:bg-zinc-800 border-zinc-800' : 'hover:bg-zinc-100 border-zinc-200'}`}
                  title="Toggle Fullscreen"
                >
                  {isFullscreen ? <Minimize className="h-4.5 w-4.5" /> : <Maximize className="h-4.5 w-4.5" />}
                </button>

                {readerViewMode === "interactive" && (
                  <>
                    {/* Add Bookmark in reader */}
                    <button
                      onClick={handleReaderBookmark}
                      className={`p-2 rounded-lg border transition-colors text-gold hover:scale-105 active:scale-95 cursor-pointer ${readerTheme === 'dark' ? 'hover:bg-zinc-800 border-zinc-800' : 'hover:bg-zinc-100 border-zinc-200'}`}
                      title="Bookmark Current Chapter"
                    >
                      <BmkIcon className="h-4.5 w-4.5 fill-gold" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Custom Interactive Settings Toolbar (Only shown in reflowable reader) */}
            {readerViewMode === "interactive" && (
              <div className={`h-12 border-b px-6 flex items-center justify-between text-xs shrink-0 select-none overflow-x-auto gap-4 ${
                readerTheme === 'dark' ? 'bg-[#1a1a1f] border-zinc-800/80 text-slate-300' : 'bg-zinc-50 border-zinc-200 text-slate-700'
              }`}>
                {/* 1. Chapter selection / Table of Contents */}
                <div className="flex items-center gap-2">
                  <span className="font-bold uppercase tracking-wider text-[9px] opacity-60">ToC:</span>
                  <select
                    value={readerChapter}
                    onChange={(e) => {
                      const idx = Number(e.target.value);
                      setReaderChapter(idx);
                      const estPage = Math.min(book.pages, Math.round(((idx + 1) / simulated.chapters.length) * book.pages));
                      setCurrentProgressPage(estPage);
                      updateReadingProgress(book.id, estPage).catch(() => {});
                    }}
                    className={`px-3 py-1 rounded-md text-xs font-semibold focus:outline-none border ${
                      readerTheme === 'dark' ? 'bg-[#22222a] border-zinc-800 text-white' : 'bg-white border-zinc-200 text-slate-900'
                    }`}
                  >
                    {simulated.chapters.map((chap, idx) => (
                      <option key={idx} value={idx}>
                        {chap.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Text Typography controls */}
                <div className="flex items-center gap-4">
                  {/* Font Family select */}
                  <div className="flex items-center gap-1">
                    <Type className="h-4 w-4 opacity-50" />
                    <select
                      value={readerFontFamily}
                      onChange={(e) => setReaderFontFamily(e.target.value as any)}
                      className={`px-2 py-0.5 rounded text-[11px] focus:outline-none border ${
                        readerTheme === 'dark' ? 'bg-[#22222a] border-zinc-800 text-white' : 'bg-white border-zinc-200 text-slate-900'
                      }`}
                    >
                      <option value="serif">Serif</option>
                      <option value="sans">Sans-Serif</option>
                      <option value="mono">Monospace</option>
                    </select>
                  </div>

                  {/* Font Size select */}
                  <div className="flex items-center border rounded-md overflow-hidden bg-white/5 border-current/10">
                    <button
                      onClick={() => {
                        const sizes: ("sm" | "base" | "lg" | "xl" | "2xl" | "3xl")[] = ["sm", "base", "lg", "xl", "2xl", "3xl"];
                        const curIdx = sizes.indexOf(readerFontSize);
                        if (curIdx > 0) setReaderFontSize(sizes[curIdx - 1]);
                      }}
                      className="px-2 py-0.5 font-bold hover:bg-white/10"
                    >
                      A-
                    </button>
                    <span className="px-2 text-[10px] font-mono uppercase font-bold border-x border-current/10">{readerFontSize}</span>
                    <button
                      onClick={() => {
                        const sizes: ("sm" | "base" | "lg" | "xl" | "2xl" | "3xl")[] = ["sm", "base", "lg", "xl", "2xl", "3xl"];
                        const curIdx = sizes.indexOf(readerFontSize);
                        if (curIdx < sizes.length - 1) setReaderFontSize(sizes[curIdx + 1]);
                      }}
                      className="px-2 py-0.5 font-bold hover:bg-white/10"
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* 3. Theme Toggles */}
                <div className="flex items-center gap-2">
                  <span className="font-bold uppercase tracking-wider text-[9px] opacity-60">Theme:</span>
                  <div className="flex p-0.5 rounded-lg bg-black/10 border border-current/10">
                    <button
                      onClick={() => setReaderTheme("light")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${readerTheme === 'light' ? 'bg-white text-slate-950 shadow-sm' : 'opacity-60 hover:opacity-100 text-current'}`}
                    >
                      Light
                    </button>
                    <button
                      onClick={() => setReaderTheme("sepia")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${readerTheme === 'sepia' ? 'bg-[#EADFCA] text-[#433422] shadow-sm' : 'opacity-60 hover:opacity-100 text-current'}`}
                    >
                      Sepia
                    </button>
                    <button
                      onClick={() => setReaderTheme("dark")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${readerTheme === 'dark' ? 'bg-zinc-800 text-white shadow-sm' : 'opacity-60 hover:opacity-100 text-current'}`}
                    >
                      Dark
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Main content viewport */}
            <div className="grow overflow-y-auto p-4 sm:p-8 flex flex-col">
              {readerViewMode === "interactive" ? (
                <div className="max-w-2xl mx-auto w-full flex-grow flex flex-col justify-between py-4 sm:py-8 relative">
                  
                  {/* Slim progress bar indicator at top of page body */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden mb-6">
                    <div className="h-full bg-gold transition-all duration-300" style={{ width: `${progressPercentage}%` }} />
                  </div>

                  <div className="space-y-6 pt-4">
                    <motion.h2 
                      key={currentChapObj.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-2xl sm:text-3xl font-serif font-bold text-center border-b pb-4 mb-8 border-current/15"
                    >
                      {currentChapObj.title}
                    </motion.h2>

                    <div className={`${fontClasses} ${sizeClasses} space-y-6 text-justify leading-relaxed`}>
                      {currentChapObj.content.map((para, pIdx) => (
                        <motion.p
                          key={pIdx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: pIdx * 0.1 }}
                          className="indent-6 text-current"
                        >
                          {para}
                        </motion.p>
                      ))}
                    </div>
                  </div>

                  {/* Stately bottom navigations */}
                  <div className="flex items-center justify-between pt-12 mt-12 border-t border-current/10 shrink-0">
                    <button
                      onClick={handlePrevChapter}
                      disabled={readerChapter === 0}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 cursor-pointer ${
                        readerChapter === 0
                          ? "opacity-30 cursor-not-allowed border-transparent"
                          : readerTheme === 'dark' ? 'hover:bg-zinc-800 border-zinc-800 text-white bg-zinc-900' : 'hover:bg-zinc-100 border-zinc-200 text-slate-800 bg-white'
                      }`}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      {language === "am" ? "ያለፈው ምዕራፍ" : "Previous Chapter"}
                    </button>

                    <span className="text-xs font-mono opacity-55 font-bold tracking-wider">
                      Chapter {readerChapter + 1} of {simulated.chapters.length}
                    </span>

                    <button
                      onClick={handleNextChapter}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 cursor-pointer ${
                        readerTheme === 'dark' ? 'hover:bg-zinc-800 border-zinc-800 text-white bg-zinc-900' : 'hover:bg-zinc-100 border-zinc-200 text-slate-800 bg-white'
                      }`}
                    >
                      {readerChapter === simulated.chapters.length - 1 ? (language === "am" ? "ጨርስ" : "Finish") : (language === "am" ? "ቀጣይ ምዕራፍ" : "Next Chapter")}
                      {readerChapter < simulated.chapters.length - 1 && <ChevronRight className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0a0a0b]/90 rounded-3xl overflow-hidden p-1">
                  {book.readOnlineLink.includes("archive.org") ? (
                    <iframe
                      src={`${book.readOnlineLink}?ui=embed`}
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      webkitallowfullscreen="true"
                      mozallowfullscreen="true"
                      allowFullScreen
                      className="rounded-2xl border border-dark-border shadow-2xl bg-white max-w-5xl mx-auto h-full"
                    />
                  ) : (
                    <iframe
                      src={book.readOnlineLink}
                      width="100%"
                      height="100%"
                      className="rounded-2xl border border-dark-border shadow-2xl bg-white max-w-5xl mx-auto h-full"
                      title="EthioBooks Document Viewer"
                    />
                  )}
                </div>
              )}
            </div>

            {/* Interactive Reader bottom metrics footer bar */}
            {readerViewMode === "interactive" && (
              <div className={`h-10 border-t px-6 flex items-center justify-between text-[10px] font-mono font-semibold shrink-0 select-none ${
                readerTheme === 'dark' ? 'bg-[#18181c] border-zinc-800 text-dark-muted' : 'bg-zinc-100 border-zinc-200 text-slate-500'
              }`}>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Estimated chapter remaining: {readTimeLeft} min{readTimeLeft > 1 ? 's' : ''}
                </span>

                <span>
                  Overall book: {progressPercentage}% read (estimated {currentProgressPage} / {book.pages} pages)
                </span>
              </div>
            )}
          </div>
        );
      })()}

      {/* 5. Ratings & Customer Reviews Panel */}
      <div className="space-y-6 pt-12 border-t border-dark-border">
        <h2 className="text-2xl font-serif font-bold tracking-tight text-white">
          {t("ratingsAndReviews")}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Review form (requires login) */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-dark-card border border-dark-border space-y-4">
            <h3 className="text-sm font-serif font-bold uppercase tracking-wider text-white">
              {t("writeReview")}
            </h3>

            {user ? (
              <form onSubmit={handleAddReview} className="space-y-4">
                {reviewSuccess && <p className="text-xs text-gold font-semibold">{reviewSuccess}</p>}
                {reviewError && <p className="text-xs text-rose-500 font-semibold">{reviewError}</p>}

                <div>
                  <label className="block text-xs font-semibold text-dark-muted uppercase tracking-wider mb-2 font-mono">{t("rating")}</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        type="button"
                        key={val}
                        onClick={() => setReviewRating(val)}
                        className="p-1 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star className={`h-6 w-6 ${reviewRating >= val ? "text-gold fill-gold" : "text-[#16181d] border-dark-border"}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark-muted uppercase tracking-wider mb-2 font-mono">Comment</label>
                  <textarea
                    rows={4}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder={t("commentPlaceholder")}
                    className="w-full px-3 py-2 rounded-xl border border-dark-border bg-[#16181d] text-white focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold text-sm font-medium"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gold hover:bg-gold-hover text-slate-950 font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Review</span>
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-dark-muted leading-relaxed">
                  Log in to track your reading goals, bookmark pages, and submit custom reader reviews!
                </p>
                <Link
                  to="/auth"
                  className="block w-full py-3 bg-gold hover:bg-gold-hover text-slate-950 text-center rounded-xl text-xs font-bold shadow-md shadow-gold/10 transition-colors"
                >
                  Log In to Write Review
                </Link>
              </div>
            )}
          </div>

          {/* List of reviews */}
          <div className="lg:col-span-8 space-y-4 max-h-[450px] overflow-y-auto pr-2">
            {bookReviews.length > 0 ? (
              bookReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-2xl bg-dark-card border border-dark-border space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="bg-[#16181d] h-9 w-9 rounded-full flex items-center justify-center font-bold text-gold border border-dark-border uppercase font-serif text-sm">
                        {rev.username.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {rev.username}
                        </h4>
                        <span className="text-[10px] text-dark-muted font-mono">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-3.5 w-3.5 ${
                            rev.rating >= star ? "text-gold fill-gold" : "text-slate-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-dark-text font-light leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
              ))
            ) : (
              <div className="p-8 text-center border border-dashed border-dark-border rounded-3xl">
                <p className="text-sm text-dark-muted italic">
                  {t("beFirstReview")}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
