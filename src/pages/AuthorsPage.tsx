import { useApp } from "../context/AppContext";
import { User, Calendar, BookOpen, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function AuthorsPage() {
  const { t, language, authors, books } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-dark-bg text-dark-text">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold text-white tracking-tight">
          {t("authors")}
        </h1>
        <p className="text-sm text-dark-muted">
          Discover biographical profiles of pioneering Ethiopian writers and global classic authors whose works are hosted in the library.
        </p>
      </div>

      {/* Authors list block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {authors.map((author, idx) => {
          const authorName = language === "am" ? author.nameAm : author.name;
          const authorBio = language === "am" ? author.bioAm : author.bio;

          // Find books written by this author
          const authorBooks = books.filter(b => b.authorId === author.id);

          return (
            <motion.div
              key={author.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl flex flex-col md:flex-row gap-6 hover:shadow-2xl hover:border-gold/30 transition-all"
            >
              {/* Photo */}
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-dark-bg overflow-hidden shrink-0 mx-auto border border-dark-border shadow-md">
                <img
                  src={author.image}
                  alt={author.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300";
                  }}
                />
              </div>

              {/* Bio details */}
              <div className="grow space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-serif font-bold text-white text-center md:text-left tracking-tight">
                    {authorName}
                  </h3>

                  {/* Lifespan */}
                  <div className="flex items-center justify-center md:justify-start gap-1 text-dark-muted text-xs font-semibold mb-2">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    <span>
                      {author.birthYear} — {author.deathYear || "Present"}
                    </span>
                  </div>

                  <p className="text-xs text-dark-text font-light leading-relaxed select-text line-clamp-3">
                    {authorBio}
                  </p>
                </div>

                {/* Books published in library count */}
                <div className="flex items-center justify-between pt-3 border-t border-dark-border">
                  <div className="flex items-center gap-1.5 text-xs text-dark-muted font-semibold uppercase tracking-wider font-mono">
                    <BookOpen className="h-4 w-4 text-gold" />
                    <span>{authorBooks.length} Books cataloged</span>
                  </div>

                  <span className="text-[10px] font-mono font-bold text-dark-muted">
                    ID: {author.id}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
