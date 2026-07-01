import fs from "fs";
import path from "path";
import crypto from "crypto";

// Database file path in workspace root
const DB_PATH = path.join(process.cwd(), "data", "db.json");

// Ensure data directory exists
function ensureDbDir() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  salt: string;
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
  rating: number; // calculated from reviews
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

export interface Favorite {
  userId: string;
  bookId: string;
}

export interface ReadingProgress {
  userId: string;
  bookId: string;
  currentPage: number;
  progress: number; // percentage
  lastRead: string;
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

export interface DatabaseSchema {
  users: User[];
  books: Book[];
  authors: Author[];
  categories: Category[];
  reviews: Review[];
  favorites: Favorite[];
  readingHistory: ReadingProgress[];
  bookmarks: Bookmark[];
  readingGoals: ReadingGoal[];
}

// Cryptographic Password Hashing Helpers
function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
}

function generateSalt(): string {
  return crypto.randomBytes(16).toString("hex");
}

// Initial Mock Data to Pre-populate
const initialCategories: Category[] = [
  { id: "fiction", name: "Fiction", nameAm: "ልብ ወለድ", icon: "BookOpen" },
  { id: "history", name: "History & Heritage", nameAm: "ታሪክና ቅርስ", icon: "Milestone" },
  { id: "biography", name: "Biography", nameAm: "የሕይወት ታሪክ", icon: "User" },
  { id: "poetry", name: "Poetry", nameAm: "ግጥምና ቅኔ", icon: "PenTool" },
  { id: "philosophy", name: "Philosophy", nameAm: "ፍልስፍና", icon: "Lightbulb" },
  { id: "education", name: "Education", nameAm: "ትምህርት", icon: "GraduationCap" }
];

const initialAuthors: Author[] = [
  {
    id: "haddis",
    name: "Haddis Alemayehu",
    nameAm: "ሀዲስ አለማየሁ",
    bio: "Haddis Alemayehu was an Ethiopian novelist and foreign minister. His novel Fikir Eske Mekabir is considered a classic of modern Ethiopian literature.",
    bioAm: "ክቡር ዶክተር ሀዲስ አለማየሁ ታዋቂ ኢትዮጵያዊ ደራሲና የውጭ ጉዳይ ሚኒስትር ነበሩ። ታላቁ የስነ-ጽሁፍ ስራቸው 'ፍቅር እስከ መቃብር' በዘመናዊ የኢትዮጵያ ስነ-ጽሁፍ ታሪክ ትልቅ ቦታ አለው።",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
    birthYear: 1910,
    deathYear: 2003
  },
  {
    id: "tsegaye",
    name: "Tsegaye Gabre-Medhin",
    nameAm: "ጸጋዬ ገብረ መድኅን",
    bio: "Laureate Tsegaye Gabre-Medhin was an Ethiopian poet, playwright, and scholar who wrote extensively in both Amharic and English.",
    bioAm: "ሎሬት ጸጋዬ ገብረ መድኅን ታዋቂ ኢትዮጵያዊ ገጣሚ፣ ቴአትር ጸሐፊ እና ምሁር ነበሩ። በአማርኛና በኢንግሊዝኛ በርካታ ድንቅ ስራዎችን አበርክተዋል።",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    birthYear: 1936,
    deathYear: 2006
  },
  {
    id: "gutenberg_authors",
    name: "Classic Authors Collection",
    nameAm: "የጥንታዊያን ደራሲያን ስብስብ",
    bio: "A collective profiles of classic worldwide writers whose works are available in the public domain globally.",
    bioAm: "ስራዎቻቸው በአለም አቀፍ ደረጃ በነጻ የህዝብ ይዞታነት የሚገኙ ታዋቂ የአለም ጥንታዊያን ደራሲያን ስብስብ።",
    image: "https://images.unsplash.com/photo-1476617449553-07667a1c4ad3?auto=format&fit=crop&q=80&w=300",
    birthYear: 1800,
    deathYear: "Various"
  }
];

const initialBooks: Book[] = [
  {
    id: "fikir-eske-mekabir",
    title: "Love Unto Crypt (Fikir Eske Mekabir)",
    titleAm: "ፍቅር እስከ መቃብር",
    author: "Haddis Alemayehu",
    authorId: "haddis",
    language: "am",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
    description: "Fikir Eske Mekabir is a famous Amharic novel. It portrays the rigid social stratification, feudal system, and tragic love story in early 20th century Ethiopia.",
    descriptionAm: "ፍቅር እስከ መቃብር በሀዲስ አለማየሁ የተፃፈ ታዋቂ የአማርኛ ልብወለድ ነው። በሀያኛው ክፍለ ዘመን መጀመሪያ ላይ በነበረው የኢትዮጵያ ባላባታዊ ስርአት፣ የክፍል መደቦች ክፍፍል እና አሳዛኝ የፍቅር ታሪክ ዙሪያ ያጠነጥናል።",
    pages: 382,
    publicationYear: 1966,
    publisher: "Berhanena Selam Printing Press",
    ISBN: "978-1544947950",
    rating: 4.8,
    reviewCount: 3,
    tags: ["Classic", "Feudalism", "Romance", "Drama", "Ethiopia"],
    readOnlineLink: "https://archive.org/details/fikireskemekabir",
    purchaseLink: "https://www.amazon.com/dp/1544947950",
    source: "Internet Archive",
    licenseType: "Public Domain / Educational Share",
    availability: "available",
    views: 1250,
    downloads: 340
  },
  {
    id: "esat-woy-abebe",
    title: "Fire or Flower (Esat woy Abebe)",
    titleAm: "እሳት ወይ አበባ",
    author: "Tsegaye Gabre-Medhin",
    authorId: "tsegaye",
    language: "am",
    category: "Poetry",
    categoryId: "poetry",
    coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
    description: "Esat woy Abebe is an incredible anthology of philosophical and emotional poetry written by Laureate Tsegaye Gabre-Medhin.",
    descriptionAm: "እሳት ወይ አበባ በሎሬት ጸጋዬ ገብረ መድኅን የተፃፈ ጥልቅ ፍልስፍናዊ እና ስሜታዊ ግጥሞችን የያዘ ምርጥ የስብስብ መድብል ነው።",
    pages: 144,
    publicationYear: 1973,
    publisher: "Kuraz Publishing",
    ISBN: "978-1512820794",
    rating: 4.9,
    reviewCount: 2,
    tags: ["Poetry", "Philosophy", "Laureate", "Classic", "Heritage"],
    readOnlineLink: "https://archive.org/details/esat-woy-abebe",
    purchaseLink: "https://www.amazon.com",
    source: "Internet Archive",
    licenseType: "Educational Reference",
    availability: "available",
    views: 890,
    downloads: 190
  },
  {
    id: "pride-and-prejudice",
    title: "Pride and Prejudice",
    titleAm: "ኩራትና ቅድመ-ፍርድ (ትርጉም)",
    author: "Jane Austen",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400",
    description: "A romantic masterpiece of manners, following the turbulent relationship between Elizabeth Bennet and Fitzwilliam Darcy.",
    descriptionAm: "በኤልሳቤጥ ቤኔት እና በፊዝዊሊያም ዳርሲ መካከል ያለውን ማዕበል የበዛበት ግንኙነት የሚከታተል የባህሪዎች እና የፍቅር ድንቅ ስራ።",
    pages: 284,
    publicationYear: 1813,
    publisher: "T. Egerton",
    ISBN: "978-0141439517",
    rating: 4.7,
    reviewCount: 1,
    tags: ["Romance", "Classics", "Society", "British"],
    readOnlineLink: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
    purchaseLink: "https://www.gutenberg.org/ebooks/1342",
    source: "Project Gutenberg",
    licenseType: "Gutenberg License (Public Domain)",
    availability: "available",
    views: 1540,
    downloads: 980
  },
  {
    id: "alice-in-wonderland",
    title: "Alice's Adventures in Wonderland",
    titleAm: "አሊስ በድንቅ ምድር",
    author: "Lewis Carroll",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400",
    description: "Alice falls down a rabbit hole into a fantasy world populated by peculiar, anthropomorphic creatures.",
    descriptionAm: "አሊስ በተባለችው ታዳጊ አማካኝነት ጥንቸል ጉድጓድ ውስጥ በመግባት እንግዳ ፍጥረታት ወደሞሉባት አስገራሚ ምናባዊ አለም ውስጥ የምታደርገው ጉዞ።",
    pages: 120,
    publicationYear: 1865,
    publisher: "Macmillan",
    ISBN: "978-0192738295",
    rating: 4.5,
    reviewCount: 1,
    tags: ["Fantasy", "Children", "Adventure", "British"],
    readOnlineLink: "https://www.gutenberg.org/files/11/11-h/11-h.htm",
    purchaseLink: "https://www.gutenberg.org/ebooks/11",
    source: "Project Gutenberg",
    licenseType: "Gutenberg License (Public Domain)",
    availability: "available",
    views: 670,
    downloads: 320
  },
  {
    id: "kebra-nagast",
    title: "The Kebra Nagast (The Glory of Kings)",
    titleAm: "ክብረ ነገሥት",
    author: "Classic Authors Collection",
    authorId: "gutenberg_authors",
    language: "bilingual",
    category: "History & Heritage",
    categoryId: "history",
    coverImage: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=400",
    description: "The Kebra Nagast is an account of how the Queen of Sheba met King Solomon, and how the Ark of the Covenant was brought to Ethiopia.",
    descriptionAm: "ክብረ ነገሥት የንግሥተ ሳባና የንጉሥ ሰሎሞንን ታሪክ እንዲሁም ታቦተ ጽዮን እንዴት ወደ ኢትዮጵያ እንደመጣች የሚዘግብ ታላቅ ታሪካዊ ሰነድ ነው።",
    pages: 320,
    publicationYear: 1321,
    publisher: "Traditional Ethiopian Scribes",
    ISBN: "978-1544948000",
    rating: 4.9,
    reviewCount: 2,
    tags: ["Heritage", "History", "Ethiopic", "Solomonic", "Sacred"],
    readOnlineLink: "https://archive.org/details/kebranagastglory00budg_0",
    purchaseLink: "https://www.amazon.com",
    source: "Internet Archive",
    licenseType: "Public Domain / Historical Document",
    availability: "available",
    views: 2100,
    downloads: 710
  },
  {
    id: "frankenstein",
    title: "Frankenstein; Or, The Modern Prometheus",
    titleAm: "ፍራንከንስታይን",
    author: "Mary Wollstonecraft Shelley",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1605335446077-e854fa135cd2?auto=format&fit=crop&q=80&w=400",
    description: "The classic tale of Victor Frankenstein, a brilliant but unorthodox scientist who creates a sapient creature in an unorthodox scientific experiment.",
    descriptionAm: "በሳይንሳዊ ሙከራ ፍጡርን ስለፈጠረው ስለምሁሩ ቪክቶር ፍራንከንስታይን የሚተርክ የሳይንስ ልብወለድ።",
    pages: 280,
    publicationYear: 1818,
    publisher: "Lackington, Hughes, Harding, Mavor & Jones",
    ISBN: "978-0486282114",
    rating: 4.8,
    reviewCount: 3,
    tags: ["Horror", "Science Fiction", "Classic", "British"],
    readOnlineLink: "https://www.gutenberg.org/files/84/84-h/84-h.htm",
    purchaseLink: "https://www.gutenberg.org/ebooks/84",
    source: "Project Gutenberg",
    licenseType: "Gutenberg License (Public Domain)",
    availability: "available",
    views: 1850,
    downloads: 400
  },
  {
    id: "the-time-machine",
    title: "The Time Machine",
    titleAm: "የጊዜ ማሽን",
    author: "H. G. Wells",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Science Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1549479373-ba413bfbeddd?auto=format&fit=crop&q=80&w=400",
    description: "The Time Machine is a science fiction novella by H. G. Wells, generally credited with the popularization of the concept of time travel.",
    descriptionAm: "ስለ ጊዜ ጉዞ የሚተርክ የኤች ጂ ዌልስ ታዋቂ የሳይንስ ልብወለድ።",
    pages: 118,
    publicationYear: 1895,
    publisher: "William Heinemann",
    ISBN: "978-1544948001",
    rating: 4.6,
    reviewCount: 2,
    tags: ["Sci-Fi", "Time Travel", "Classic", "Adventure"],
    readOnlineLink: "https://www.gutenberg.org/files/35/35-h/35-h.htm",
    purchaseLink: "https://www.gutenberg.org/ebooks/35",
    source: "Project Gutenberg",
    licenseType: "Gutenberg License (Public Domain)",
    availability: "available",
    views: 1420,
    downloads: 320
  },
  {
    id: "moby-dick",
    title: "Moby Dick; Or, The Whale",
    titleAm: "ሞቢ ዲክ",
    author: "Herman Melville",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1518381831876-0bfda151cee5?auto=format&fit=crop&q=80&w=400",
    description: "The epic tale of the voyage of the whaling ship Pequod and its captain, Ahab, who relentlessly pursues the great white sperm whale, Moby Dick.",
    descriptionAm: "በካፒቴን አሃብ እና በሞቢ ዲክ የተሰኘው ታላቁ ነጭ አሳ ነባሪ መካከል ስላለው ፉክክር የሚተርክ።",
    pages: 720,
    publicationYear: 1851,
    publisher: "Harper & Brothers",
    ISBN: "978-1503280786",
    rating: 4.9,
    reviewCount: 4,
    tags: ["Adventure", "Classics", "Marine", "Epic"],
    readOnlineLink: "https://www.gutenberg.org/files/2701/2701-h/2701-h.htm",
    purchaseLink: "https://www.gutenberg.org/ebooks/2701",
    source: "Project Gutenberg",
    licenseType: "Gutenberg License (Public Domain)",
    availability: "available",
    views: 2900,
    downloads: 850
  },
  {
    id: "hatata-zera-yacob",
    title: "The Treatise of Zera Yacob",
    titleAm: "ሀተታ ዘርአ ያዕቆብ",
    author: "Zera Yacob",
    authorId: "gutenberg_authors",
    language: "bilingual",
    category: "Philosophy",
    categoryId: "philosophy",
    coverImage: "https://images.unsplash.com/photo-1574488347895-cd2f0a133d1c?auto=format&fit=crop&q=80&w=400",
    description: "A 17th-century philosophical text by the Ethiopian philosopher Zera Yacob, known for its rationalism and early exploration of human equality.",
    descriptionAm: "በ17ኛው ክፍለ ዘመን በኢትዮጵያዊው ፈላስፋ ዘርአ ያዕቆብ የተፃፈ፣ ረቂቅ የምክንያታዊነት እና የሰው ልጅ እኩልነት ፍልስፍናን የያዘ ታላቅ የስነ-ጽሁፍ ስራ።",
    pages: 65,
    publicationYear: 1667,
    publisher: "Ethiopian Scribes",
    ISBN: "978-0000000001",
    rating: 4.9,
    reviewCount: 5,
    tags: ["Philosophy", "Ethiopia", "Rationalism", "Heritage"],
    readOnlineLink: "https://archive.org/details/Zarayaqob",
    purchaseLink: "https://archive.org",
    source: "Internet Archive",
    licenseType: "Public Domain",
    availability: "available",
    views: 4500,
    downloads: 1200
  },
  {
    id: "wadaje-libe",
    title: "Wadaje Libe",
    titleAm: "ወዳጄ ልቤ",
    author: "Blatten Geta Heruy Welde Selassie",
    authorId: "gutenberg_authors",
    language: "am",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
    description: "One of the earliest Amharic literary words exploring morality, human nature, and philosophy, written by a prominent Ethiopian intellectual.",
    descriptionAm: "በብላቴን ጌታ ህሩይ ወልደስላሴ የተፃፈ፣ የሰውን ልጅ ተፈጥሮ፣ ስነ ምግባር እና ፍልስፍናን የሚዳስስ ከቀዳሚዎቹ የአማርኛ ስነ-ጽሁፍ ስራዎች አንዱ።",
    pages: 95,
    publicationYear: 1923,
    publisher: "Addis Ababa",
    ISBN: "978-0000000002",
    rating: 4.7,
    reviewCount: 3,
    tags: ["Classic", "Morality", "Ethiopia", "Philosophy"],
    readOnlineLink: "https://archive.org",
    purchaseLink: "https://archive.org",
    source: "Internet Archive",
    licenseType: "Public Domain",
    availability: "available",
    views: 2100,
    downloads: 540
  },
  {
    id: "tale-of-two-cities",
    title: "A Tale of Two Cities",
    titleAm: "የሁለት ከተሞች ታሪክ (ትርጉም)",
    author: "Charles Dickens",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&q=80&w=400",
    description: "A historical novel set in London and Paris before and during the French Revolution.",
    descriptionAm: "ከፈረንሳይ አብዮት በፊት እና በወቅቱ በለንደን እና ፓሪስ ከተሞች ውስጥ የተፈጸመ ታሪካዊ ልብወለድ።",
    pages: 489,
    publicationYear: 1859,
    publisher: "Chapman & Hall",
    ISBN: "978-0141439609",
    rating: 4.8,
    reviewCount: 10,
    tags: ["Historical", "Classic", "French Revolution", "British"],
    readOnlineLink: "https://www.gutenberg.org/ebooks/98",
    purchaseLink: "https://www.gutenberg.org/ebooks/98",
    source: "Project Gutenberg",
    licenseType: "Public Domain",
    availability: "available",
    views: 3400,
    downloads: 1100
  },
  {
    id: "sherlock-holmes",
    title: "The Adventures of Sherlock Holmes",
    titleAm: "የሼርሎክ ሆልምስ ጀብዱዎች",
    author: "Arthur Conan Doyle",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1618666012174-83b441c0bc76?auto=format&fit=crop&q=80&w=400",
    description: "A collection of twelve short stories featuring the famous detective Sherlock Holmes and Dr. Watson.",
    descriptionAm: "ስማቸው የገነነው መርማሪ ሼርሎክ ሆልምስ እና ዶክተር ዋትሰንን የሚያሳትፉ አስራ ሁለት አጫጭር የጀብዱ ታሪኮች ስብስብ።",
    pages: 350,
    publicationYear: 1892,
    publisher: "George Newnes",
    ISBN: "978-0140437713",
    rating: 4.9,
    reviewCount: 15,
    tags: ["Mystery", "Detective", "Classic", "British"],
    readOnlineLink: "https://www.gutenberg.org/ebooks/1661",
    purchaseLink: "https://www.gutenberg.org/ebooks/1661",
    source: "Project Gutenberg",
    licenseType: "Public Domain",
    availability: "available",
    views: 5200,
    downloads: 1800
  },
  {
    id: "tobia",
    title: "Tobia (Lebb Walled Tarik)",
    titleAm: "ጦቢያ (ልብ ወለድ ታሪክ)",
    author: "Afewerk Gebre Jesus",
    authorId: "gutenberg_authors",
    language: "am",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400",
    description: "Published in 1908, this is historically widely considered the very first novel written in Amharic.",
    descriptionAm: "በ1900 ዓ.ም የታተመውና በታሪክ የመጀመሪያው የአማርኛ ልብወለድ ተብሎ የሚታወቀው የነጋድራስ አፈወርቅ ገብረ ኢየሱስ ድንቅ ስራ።",
    pages: 110,
    publicationYear: 1908,
    publisher: "Rome",
    ISBN: "978-0000000003",
    rating: 4.8,
    reviewCount: 4,
    tags: ["Classic", "Historical", "Pioneer", "Ethiopia"],
    readOnlineLink: "https://archive.org",
    purchaseLink: "https://archive.org",
    source: "Internet Archive",
    licenseType: "Public Domain",
    availability: "available",
    views: 3100,
    downloads: 890
  },
  {
    id: "romeo-and-juliet",
    title: "Romeo and Juliet",
    titleAm: "ሮሚዮ እና ዡልየት (ትርጉም)",
    author: "William Shakespeare",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Drama",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400",
    description: "A tragedy written by William Shakespeare early in his career about two young Italian star-crossed lovers.",
    descriptionAm: "በዊሊያም ሼክስፒር የተፃፈ የሁለት ወጣት ጥንዶች መጨረሻው ያላማረ አሳዛኝ የፍቅር ታሪክ።",
    pages: 200,
    publicationYear: 1597,
    publisher: "John Danter",
    ISBN: "978-0140707014",
    rating: 4.9,
    reviewCount: 20,
    tags: ["Tragedy", "Romance", "Play", "Classic"],
    readOnlineLink: "https://www.gutenberg.org/ebooks/1112",
    purchaseLink: "https://www.gutenberg.org/ebooks/1112",
    source: "Project Gutenberg",
    licenseType: "Public Domain",
    availability: "available",
    views: 6500,
    downloads: 3000
  },
  {
    id: "the-odyssey",
    title: "The Odyssey",
    titleAm: "ዘ ኦዲሲ (ኦዲሴዎስ)",
    author: "Homer",
    authorId: "gutenberg_authors",
    language: "en",
    category: "History & Heritage",
    categoryId: "history",
    coverImage: "https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?auto=format&fit=crop&q=80&w=400",
    description: "One of two major ancient Greek epic poems attributed to Homer, focusing on the Greek hero Odysseus and his journey home.",
    descriptionAm: "ከጥንታዊ ግሪክ ስነ-ጽሁፎች አንዱ የሆነውና፣ ጀግናው ኦዲሴዎስ ከትሮይ ጦርነት በኋላ ወደ ሀገሩ ያደረገውን ጉዞ የሚተረክ የግጥም ድርሳን (Epic poem)።",
    pages: 541,
    publicationYear: -800,
    publisher: "Ancient Greece",
    ISBN: "978-0140268867",
    rating: 4.7,
    reviewCount: 12,
    tags: ["Epic", "Greek Mythology", "Classic", "Adventure"],
    readOnlineLink: "https://www.gutenberg.org/ebooks/1727",
    purchaseLink: "https://www.gutenberg.org/ebooks/1727",
    source: "Project Gutenberg",
    licenseType: "Public Domain",
    availability: "available",
    views: 4100,
    downloads: 1540
  },
  {
    id: "the-metamorphosis",
    title: "The Metamorphosis",
    titleAm: "ዘ ሜታሞርፎሲስ",
    author: "Franz Kafka",
    authorId: "gutenberg_authors",
    language: "en",
    category: "Fiction",
    categoryId: "fiction",
    coverImage: "https://images.unsplash.com/photo-1585807466827-c10ce76652af?auto=format&fit=crop&q=80&w=400",
    description: "A novella telling the story of salesman Gregor Samsa, who wakes one morning to find himself inexplicably transformed into a huge insect.",
    descriptionAm: "ግሪጎር ሳምሳ የተባለ ገፀ ባህሪ በአንድ ጧት ከእንቅልፉ ሲነቃ ወደ ትልቅ ነፍሳትነት (ትኋን) ተቀይሮ ራሱን ስለማግኘቱ የሚተርክ ድንቅ የፍራንዝ ካፍካ ልብወለድ።",
    pages: 74,
    publicationYear: 1915,
    publisher: "Kurt Wolff Verlag",
    ISBN: "978-0553213690",
    rating: 4.8,
    reviewCount: 8,
    tags: ["Novella", "Surrealism", "Classic", "Philosophy"],
    readOnlineLink: "https://www.gutenberg.org/ebooks/5200",
    purchaseLink: "https://www.gutenberg.org/ebooks/5200",
    source: "Project Gutenberg",
    licenseType: "Public Domain",
    availability: "available",
    views: 3800,
    downloads: 1450
  }
];

const initialReviews: Review[] = [
  {
    id: "rev1",
    bookId: "fikir-eske-mekabir",
    bookTitle: "Love Unto Crypt (Fikir Eske Mekabir)",
    userId: "user",
    username: "eleni",
    rating: 5,
    comment: "This book is the absolute masterpiece of Ethiopian literature! The complex social analysis and character depth are unmatched.",
    createdAt: "2026-06-25T14:30:00Z",
    status: "approved"
  },
  {
    id: "rev2",
    bookId: "esat-woy-abebe",
    bookTitle: "Fire or Flower (Esat woy Abebe)",
    userId: "user",
    username: "eleni",
    rating: 5,
    comment: "Tsegaye Gabre-Medhin's grasp of language is phenomenal. Every poem touches the soul and sparks critical thinking.",
    createdAt: "2026-06-28T10:15:00Z",
    status: "approved"
  },
  {
    id: "rev3",
    bookId: "pride-and-prejudice",
    bookTitle: "Pride and Prejudice",
    userId: "user",
    username: "eleni",
    rating: 4,
    comment: "An enjoyable classic English novel. Darcy and Elizabeth's wit and dialogues are wonderful.",
    createdAt: "2026-06-29T16:45:00Z",
    status: "approved"
  }
];

// Seed standard admin and user
function generateInitialDb(): DatabaseSchema {
  const adminSalt = generateSalt();
  const userSalt = generateSalt();

  return {
    users: [
      {
        id: "admin",
        username: "admin",
        email: "admin@ethiobooks.com",
        passwordHash: hashPassword("admin123", adminSalt),
        salt: adminSalt,
        role: "admin",
        language: "en",
        createdAt: new Date().toISOString()
      },
      {
        id: "user",
        username: "eleni",
        email: "eleni@ethiobooks.com",
        passwordHash: hashPassword("user123", userSalt),
        salt: userSalt,
        role: "user",
        language: "am",
        createdAt: new Date().toISOString()
      }
    ],
    books: initialBooks,
    authors: initialAuthors,
    categories: initialCategories,
    reviews: initialReviews,
    favorites: [
      { userId: "user", bookId: "fikir-eske-mekabir" },
      { userId: "user", bookId: "kebra-nagast" }
    ],
    readingHistory: [
      { userId: "user", bookId: "fikir-eske-mekabir", currentPage: 124, progress: 32, lastRead: "2026-06-30T10:00:00Z" }
    ],
    bookmarks: [
      { id: "b1", userId: "user", bookId: "fikir-eske-mekabir", page: 124, note: "Beautiful description of the landscape", createdAt: "2026-06-30T10:01:00Z" }
    ],
    readingGoals: [
      { userId: "user", year: 2026, targetBooks: 12 }
    ]
  };
}

// Database state accessor
export class LocalDb {
  static getDb(): DatabaseSchema {
    ensureDbDir();
    if (!fs.existsSync(DB_PATH)) {
      const initialDb = generateInitialDb();
      fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2), "utf-8");
      return initialDb;
    }
    try {
      const content = fs.readFileSync(DB_PATH, "utf-8");
      return JSON.parse(content);
    } catch (e) {
      console.error("Failed to read local DB, fallback to seed", e);
      return generateInitialDb();
    }
  }

  static saveDb(data: DatabaseSchema) {
    ensureDbDir();
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  }

  // Auth Operations
  static registerUser(username: string, email: string, password: string, language: "en" | "am" = "en"): { user: Omit<User, "passwordHash" | "salt">; token: string } {
    const db = this.getDb();
    const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase() || u.username.toLowerCase() === username.toLowerCase());
    if (existing) {
      throw new Error("User with this email or username already exists");
    }

    const salt = generateSalt();
    const newUser: User = {
      id: "u_" + Date.now(),
      username,
      email: email.toLowerCase(),
      passwordHash: hashPassword(password, salt),
      salt,
      role: "user",
      language,
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    this.saveDb(db);

    const { passwordHash, salt: _, ...safeUser } = newUser;
    const token = Buffer.from(JSON.stringify({ id: safeUser.id, role: safeUser.role, email: safeUser.email })).toString("base64");

    return { user: safeUser, token };
  }

  static loginUser(email: string, password: string): { user: Omit<User, "passwordHash" | "salt">; token: string } {
    const db = this.getDb();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const testHash = hashPassword(password, user.salt);
    if (testHash !== user.passwordHash) {
      throw new Error("Invalid email or password");
    }

    const { passwordHash: _, salt: __, ...safeUser } = user;
    const token = Buffer.from(JSON.stringify({ id: safeUser.id, role: safeUser.role, email: safeUser.email })).toString("base64");

    return { user: safeUser, token };
  }

  static verifyToken(token: string): { id: string; role: string; email: string } | null {
    try {
      const decoded = Buffer.from(token, "base64").toString("utf-8");
      const parsed = JSON.parse(decoded);
      if (parsed && parsed.id && parsed.role) {
        return parsed;
      }
    } catch {
      // invalid token
    }
    return null;
  }

  static getUserById(id: string): Omit<User, "passwordHash" | "salt"> | null {
    const db = this.getDb();
    const user = db.users.find(u => u.id === id);
    if (!user) return null;
    const { passwordHash, salt, ...safeUser } = user;
    return safeUser;
  }

  static changePassword(userId: string, currentPass: string, newPass: string): boolean {
    const db = this.getDb();
    const userIndex = db.users.findIndex(u => u.id === userId);
    if (userIndex === -1) throw new Error("User not found");

    const user = db.users[userIndex];
    const testHash = hashPassword(currentPass, user.salt);
    if (testHash !== user.passwordHash) {
      throw new Error("Current password incorrect");
    }

    const salt = generateSalt();
    db.users[userIndex] = {
      ...user,
      salt,
      passwordHash: hashPassword(newPass, salt)
    };
    this.saveDb(db);
    return true;
  }

  // Books CRUD
  static getBooks(query: {
    search?: string;
    language?: string;
    category?: string;
    sort?: string;
    tag?: string;
  }): Book[] {
    const db = this.getDb();
    let result = [...db.books];

    // Search filter
    if (query.search) {
      const s = query.search.toLowerCase();
      result = result.filter(
        b =>
          b.title.toLowerCase().includes(s) ||
          b.titleAm.toLowerCase().includes(s) ||
          b.author.toLowerCase().includes(s) ||
          (b.publisher && b.publisher.toLowerCase().includes(s)) ||
          b.tags.some(t => t.toLowerCase().includes(s))
      );
    }

    // Language filter
    if (query.language && query.language !== "all") {
      result = result.filter(b => b.language === query.language || b.language === "bilingual");
    }

    // Category filter
    if (query.category && query.category !== "all") {
      result = result.filter(b => b.categoryId === query.category || b.category.toLowerCase() === query.category.toLowerCase());
    }

    // Tag filter
    if (query.tag) {
      result = result.filter(b => b.tags.some(t => t.toLowerCase() === query.tag?.toLowerCase()));
    }

    // Sort order
    if (query.sort) {
      switch (query.sort) {
        case "highest-rated":
          result.sort((a, b) => b.rating - a.rating);
          break;
        case "most-popular":
          result.sort((a, b) => b.views - a.views);
          break;
        case "latest":
          result.sort((a, b) => b.publicationYear - a.publicationYear);
          break;
        case "oldest":
          result.sort((a, b) => a.publicationYear - b.publicationYear);
          break;
        case "az":
          result.sort((a, b) => a.title.localeCompare(b.title));
          break;
        default:
          result.sort((a, b) => b.views - a.views); // default popular
      }
    }

    return result;
  }

  static getBookById(id: string): Book | null {
    const db = this.getDb();
    const book = db.books.find(b => b.id === id);
    if (!book) return null;

    // Increment views asynchronously / safely
    book.views += 1;
    this.saveDb(db);
    return book;
  }

  static addBook(bookData: Omit<Book, "id" | "rating" | "reviewCount" | "views" | "downloads">): Book {
    const db = this.getDb();
    const id = bookData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();
    const newBook: Book = {
      ...bookData,
      id,
      rating: 5.0,
      reviewCount: 0,
      views: 1,
      downloads: 0
    };

    db.books.push(newBook);
    this.saveDb(db);
    return newBook;
  }

  static updateBook(id: string, bookData: Partial<Book>): Book {
    const db = this.getDb();
    const idx = db.books.findIndex(b => b.id === id);
    if (idx === -1) throw new Error("Book not found");

    db.books[idx] = {
      ...db.books[idx],
      ...bookData,
      id // retain original id
    };
    this.saveDb(db);
    return db.books[idx];
  }

  static deleteBook(id: string): boolean {
    const db = this.getDb();
    const initialLen = db.books.length;
    db.books = db.books.filter(b => b.id !== id);
    db.favorites = db.favorites.filter(f => f.bookId !== id);
    db.bookmarks = db.bookmarks.filter(b => b.bookId !== id);
    db.readingHistory = db.readingHistory.filter(h => h.bookId !== id);
    db.reviews = db.reviews.filter(r => r.bookId !== id);
    this.saveDb(db);
    return db.books.length < initialLen;
  }

  // Authors CRUD
  static getAuthors(): Author[] {
    return this.getDb().authors;
  }

  static getAuthorById(id: string): Author | null {
    return this.getDb().authors.find(a => a.id === id) || null;
  }

  static addAuthor(authorData: Omit<Author, "id">): Author {
    const db = this.getDb();
    const id = authorData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();
    const newAuthor: Author = { ...authorData, id };
    db.authors.push(newAuthor);
    this.saveDb(db);
    return newAuthor;
  }

  static updateAuthor(id: string, authorData: Partial<Author>): Author {
    const db = this.getDb();
    const idx = db.authors.findIndex(a => a.id === id);
    if (idx === -1) throw new Error("Author not found");

    db.authors[idx] = { ...db.authors[idx], ...authorData, id };
    this.saveDb(db);
    return db.authors[idx];
  }

  static deleteAuthor(id: string): boolean {
    const db = this.getDb();
    const initialLen = db.authors.length;
    db.authors = db.authors.filter(a => a.id !== id);
    this.saveDb(db);
    return db.authors.length < initialLen;
  }

  // Categories CRUD
  static getCategories(): Category[] {
    return this.getDb().categories;
  }

  static addCategory(catData: Omit<Category, "id">): Category {
    const db = this.getDb();
    const id = catData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newCat = { ...catData, id };
    db.categories.push(newCat);
    this.saveDb(db);
    return newCat;
  }

  static deleteCategory(id: string): boolean {
    const db = this.getDb();
    const initialLen = db.categories.length;
    db.categories = db.categories.filter(c => c.id !== id);
    this.saveDb(db);
    return db.categories.length < initialLen;
  }

  // Reviews CRUD
  static getReviewsForBook(bookId: string): Review[] {
    return this.getDb().reviews.filter(r => r.bookId === bookId && r.status === "approved");
  }

  static getAllReviewsAdmin(): Review[] {
    return this.getDb().reviews;
  }

  static addReview(bookId: string, userId: string, username: string, rating: number, comment: string): Review {
    const db = this.getDb();
    const book = db.books.find(b => b.id === bookId);
    if (!book) throw new Error("Book not found");

    const newReview: Review = {
      id: "rev_" + Date.now(),
      bookId,
      bookTitle: book.title,
      userId,
      username,
      rating,
      comment,
      createdAt: new Date().toISOString(),
      status: "approved" // auto approve for simplicity
    };

    db.reviews.push(newReview);

    // Recalculate book rating
    const bookReviews = db.reviews.filter(r => r.bookId === bookId && r.status === "approved");
    const totalRating = bookReviews.reduce((sum, r) => sum + r.rating, 0);
    book.reviewCount = bookReviews.length;
    book.rating = parseFloat((totalRating / bookReviews.length).toFixed(1)) || 5.0;

    this.saveDb(db);
    return newReview;
  }

  static updateReviewStatus(reviewId: string, status: "approved" | "pending" | "flagged"): boolean {
    const db = this.getDb();
    const idx = db.reviews.findIndex(r => r.id === reviewId);
    if (idx === -1) return false;

    db.reviews[idx].status = status;
    this.saveDb(db);
    return true;
  }

  static deleteReview(reviewId: string): boolean {
    const db = this.getDb();
    const review = db.reviews.find(r => r.id === reviewId);
    if (!review) return false;

    db.reviews = db.reviews.filter(r => r.id !== reviewId);

    // Recalculate book rating
    const book = db.books.find(b => b.id === review.bookId);
    if (book) {
      const bookReviews = db.reviews.filter(r => r.bookId === review.bookId && r.status === "approved");
      const totalRating = bookReviews.reduce((sum, r) => sum + r.rating, 0);
      book.reviewCount = bookReviews.length;
      book.rating = bookReviews.length > 0 ? parseFloat((totalRating / bookReviews.length).toFixed(1)) : 5.0;
    }

    this.saveDb(db);
    return true;
  }

  // Favorites CRUD
  static toggleFavorite(userId: string, bookId: string): boolean {
    const db = this.getDb();
    const idx = db.favorites.findIndex(f => f.userId === userId && f.bookId === bookId);
    let isFav = false;
    if (idx === -1) {
      db.favorites.push({ userId, bookId });
      isFav = true;
    } else {
      db.favorites.splice(idx, 1);
    }
    this.saveDb(db);
    return isFav;
  }

  static getFavoritesForUser(userId: string): Book[] {
    const db = this.getDb();
    const bookIds = db.favorites.filter(f => f.userId === userId).map(f => f.bookId);
    return db.books.filter(b => bookIds.includes(b.id));
  }

  // Reading Progress CRUD
  static updateReadingProgress(userId: string, bookId: string, currentPage: number): ReadingProgress {
    const db = this.getDb();
    const book = db.books.find(b => b.id === bookId);
    if (!book) throw new Error("Book not found");

    const totalPages = book.pages || 100;
    const progress = Math.min(100, Math.max(0, Math.round((currentPage / totalPages) * 100)));

    const idx = db.readingHistory.findIndex(h => h.userId === userId && h.bookId === bookId);
    const now = new Date().toISOString();

    let record: ReadingProgress;
    if (idx === -1) {
      record = { userId, bookId, currentPage, progress, lastRead: now };
      db.readingHistory.push(record);
    } else {
      db.readingHistory[idx].currentPage = currentPage;
      db.readingHistory[idx].progress = progress;
      db.readingHistory[idx].lastRead = now;
      record = db.readingHistory[idx];
    }

    this.saveDb(db);
    return record;
  }

  static getReadingHistory(userId: string): (ReadingProgress & { book?: Book })[] {
    const db = this.getDb();
    return db.readingHistory
      .filter(h => h.userId === userId)
      .map(h => ({
        ...h,
        book: db.books.find(b => b.id === h.bookId)
      }))
      .sort((a, b) => new Date(b.lastRead).getTime() - new Date(a.lastRead).getTime());
  }

  // Bookmarks CRUD
  static getBookmarks(userId: string, bookId: string): Bookmark[] {
    return this.getDb().bookmarks.filter(b => b.userId === userId && b.bookId === bookId);
  }

  static addBookmark(userId: string, bookId: string, page: number, note: string): Bookmark {
    const db = this.getDb();
    const newBookmark: Bookmark = {
      id: "bmk_" + Date.now(),
      userId,
      bookId,
      page,
      note,
      createdAt: new Date().toISOString()
    };
    db.bookmarks.push(newBookmark);
    this.saveDb(db);
    return newBookmark;
  }

  static deleteBookmark(userId: string, bookmarkId: string): boolean {
    const db = this.getDb();
    const initialLen = db.bookmarks.length;
    db.bookmarks = db.bookmarks.filter(b => b.id !== bookmarkId || b.userId !== userId);
    this.saveDb(db);
    return db.bookmarks.length < initialLen;
  }

  // Reading Goals
  static getReadingGoal(userId: string, year: number): ReadingGoal {
    const db = this.getDb();
    let goal = db.readingGoals.find(g => g.userId === userId && g.year === year);
    if (!goal) {
      goal = { userId, year, targetBooks: 5 };
      db.readingGoals.push(goal);
      this.saveDb(db);
    }
    return goal;
  }

  static updateReadingGoal(userId: string, year: number, targetBooks: number): ReadingGoal {
    const db = this.getDb();
    const idx = db.readingGoals.findIndex(g => g.userId === userId && g.year === year);
    if (idx === -1) {
      const newGoal = { userId, year, targetBooks };
      db.readingGoals.push(newGoal);
      this.saveDb(db);
      return newGoal;
    } else {
      db.readingGoals[idx].targetBooks = targetBooks;
      this.saveDb(db);
      return db.readingGoals[idx];
    }
  }

  // Users CRUD Admin
  static getUsersAdmin(): Omit<User, "passwordHash" | "salt">[] {
    return this.getDb().users.map(({ passwordHash, salt, ...safeUser }) => safeUser);
  }

  static deleteUserAdmin(userId: string): boolean {
    if (userId === "admin") throw new Error("Cannot delete root administrator");
    const db = this.getDb();
    const initialLen = db.users.length;
    db.users = db.users.filter(u => u.id !== userId);
    db.favorites = db.favorites.filter(f => f.userId !== userId);
    db.bookmarks = db.bookmarks.filter(b => b.userId !== userId);
    db.readingHistory = db.readingHistory.filter(h => h.userId !== userId);
    db.readingGoals = db.readingGoals.filter(g => g.userId !== userId);
    this.saveDb(db);
    return db.users.length < initialLen;
  }

  // Analytics
  static getAdminAnalytics(): {
    totalBooks: number;
    totalUsers: number;
    totalAuthors: number;
    totalReviews: number;
    totalViews: number;
    popularCategory: string;
  } {
    const db = this.getDb();
    const totalViews = db.books.reduce((sum, b) => sum + b.views, 0);

    // Find popular category
    const catCounts: { [key: string]: number } = {};
    db.books.forEach(b => {
      catCounts[b.category] = (catCounts[b.category] || 0) + 1;
    });
    let popularCategory = "None";
    let maxCount = 0;
    Object.entries(catCounts).forEach(([cat, count]) => {
      if (count > maxCount) {
        maxCount = count;
        popularCategory = cat;
      }
    });

    return {
      totalBooks: db.books.length,
      totalUsers: db.users.length,
      totalAuthors: db.authors.length,
      totalReviews: db.reviews.length,
      totalViews,
      popularCategory
    };
  }
}
