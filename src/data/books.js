export const books = [
  {
    id: 'build-dont-talk',
    title: "Build, Don't Talk",
    author: 'Raj Shamani',
    category: 'Entrepreneurship',
    status: 'Completed',
    image: "/images/books/build-dont-talk.jpg",
    featured: true,
    description:
      'Explores entrepreneurship, execution, practical life skills and personal growth.',
    reflection: null,
    rating: null,
  },
  {
    id: 'subtle-art',
    title: 'The Subtle Art of Not Giving a F*ck',
    author: 'Mark Manson',
    category: 'Personal Growth',
    status: 'Completed',
    image: "/images/books/subtle-art.avif",
    featured: false,
    description:
      'Explores meaningful priorities, personal values, responsibility and accepting uncertainty.',
    reflection: null,
    rating: null,
  },
  {
    id: 'art-of-being-alone',
    title: 'The Art of Being Alone',
    author: 'Renuka Gavrani',
    category: 'Self-Discovery',
    status: 'Completed',
    image: "/images/books/art-of-being-alone.jpg",
    featured: false,
    description:
      'Explores solitude, self-awareness, emotional independence and personal development.',
    reflection: null,
    rating: null,
  },
  {
    id: 'power-of-subconscious-mind',
    title: 'The Power of Your Subconscious Mind',
    author: 'Joseph Murphy',
    category: 'Mindset',
    status: 'Completed',
    image: "/images/books/power-of-subconscious-mind.webp",
    featured: true,
    description:
      'Explores beliefs, positive thinking and the subconscious mind from the author’s perspective.',
    reflection: null,
    rating: null,
  },
  {
    id: 'art-of-seduction',
    title: 'The Art of Seduction',
    author: 'Robert Greene',
    category: 'Human Psychology',
    status: 'Completed',
    image: "/images/books/art-of-seduction.jpg",
    featured: false,
    description:
      'Examines human behavior, persuasion, attraction and social dynamics.',
    reflection: null,
    rating: null,
  },
  {
    id: 'the-alchemist',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Philosophy & Fiction',
    status: 'Completed',
    image: "/images/books/the-alchemist.webp",
    featured: true,
    description:
      'A philosophical novel exploring purpose, dreams, self-discovery and the journey of life.',
    reflection: null,
    rating: null,
  },
  {
    id: 'how-to-win-friends',
    title: 'How to Win Friends and Influence People',
    author: 'Dale Carnegie',
    category: 'Communication',
    status: 'Completed',
    image: "/images/books/how-to-win-friends.jpg",
    featured: true,
    description:
      'Explores interpersonal communication, empathy, relationship building and leadership.',
    reflection: null,
    rating: null,
  },
  {
    id: 'how-to-talk-to-anyone',
    title: 'How to Talk to Anyone',
    author: 'Leil Lowndes',
    category: 'Communication',
    status: 'Completed',
    image: "/images/books/how-to-talk-to-anyone.jpg",
    featured: false,
    description:
      'Presents practical techniques for conversation, networking and social confidence.',
    reflection: null,
    rating: null,
  },
  {
    id: 'dopamine-detox',
    title: 'Dopamine Detox',
    author: 'Thibaut Meurisse',
    category: 'Productivity & Focus',
    status: 'Completed',
    image: "/images/books/dopamine-detox.jpg",
    featured: false,
    description:
      'Explores reducing distractions, developing focus and improving productivity.',
    reflection: null,
    rating: null,
  },
  {
    id: '48-laws-of-power',
    title: 'The 48 Laws of Power',
    author: 'Robert Greene',
    category: 'Strategy & Human Psychology',
    status: 'Completed',
    image: "/images/books/48-laws-of-power.jpg",
    featured: false,
    description:
      'Explores power dynamics, strategic thinking, influence and human behavior through historical examples.',
    reflection: null,
    rating: null,
  },
]

export const featuredBooks = books.filter(
  book => book.featured
)

export const bookCategories = [
  'All',
  ...new Set(books.map(book => book.category)),
]

export const readingStats = {
  total: books.length,

  completed: books.filter(
    book => book.status === 'Completed'
  ).length,

  currentlyReading: books.filter(
    book => book.status === 'Currently Reading'
  ).length,

  categories: bookCategories.length - 1,

  authors: new Set(
    books.map(book => book.author)
  ).size,
}

export const getBookById = (id) => {
  return books.find(book => book.id === id)
}
