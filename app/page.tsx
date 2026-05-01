"use client";

import { useState } from "react";
import Image from "next/image";

// Types
interface Film {
  id: number;
  title: string;
  image: string;
  trailer?: string;
  rating: number;
  category: string;
  isPremium: boolean;
  description: string;
}

// Données des films
const films: Film[] = [
  {
    id: 1,
    title: "MTB FILM",
    image: "https://via.placeholder.com/300x400/1a1a2e/e94560?text=Space+Odyssey",
    trailer: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 5,
    category: "Sci-Fi",
    isPremium: true,
    description: "MTB"
  },
  {
    id: 2,
    title: "MTB FILM",
    image: "https://via.placeholder.com/300x400/1a1a2e/e94560?text=Love+in+Paris",
    trailer: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 4.2,
    category: "Romance",
    isPremium: false,
    description: "L'amour de MTB"
  },
  {
    id: 3,
    title: "MTB FILM",
    image: "https://via.placeholder.com/300x400/1a1a2e/e94560?text=Last+Warrior",
    trailer: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 5,
    category: "Action",
    isPremium: true,
    description: "La guerre de MTB"
  },
  {
    id: 4,
    title: "MTB House",
    image: "https://via.placeholder.com/300x400/1a1a2e/e94560?text=Mystery+House",
    trailer: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 4.3,
    category: "Horror",
    isPremium: true,
    description: "La maison hantée dans MTB house"
  },
  {
    id: 5,
    title: "MTB comedy",
    image: "https://via.placeholder.com/300x400/1a1a2e/e94560?text=Comedy+Night",
    trailer: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 4.0,
    category: "Comedy",
    isPremium: true,
    description: "Une soirée inoubliable dans MTB house"
  },
  {
    id: 6,
    title: "La romance dans la MTB house",
    image: "http://via.placeholder.com/300x400/1a",
    trailer: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 4.4,
    category: "Drama",
    isPremium: true,
    description: "Les mystères da l'amour dans MTB house."
  }
];

const categories = ["Tous", "Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi"];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? "text-yellow-400" : "text-gray-600"}>
          ★
        </span>
      ))}
      <span className="text-yellow-400 ml-1 text-sm">{rating}</span>
    </div>
  );
}

function FilmCard({ film }: { film: Film }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* IMAGE / VIDEO */}
      <div className="relative aspect-3/4 rounded overflow-hidden">
        {isHovered && film.trailer ? (
          <video
            src={film.trailer}
            autoPlay
            muted
            loop
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            src={film.image}
            alt={film.title}
            fill
            className="object-cover group-hover:scale-105 transition duration-300"
          />
        )}

        {/* LOCK OVERLAY */}
        {film.isPremium && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition z-20">
            <div className="text-center">
              <span className="text-4xl block mb-2"></span>
              <span className="text-sm text-gray-300">Contenu Premium</span>
            </div>
          </div>
        )}
      </div>

      {/* OVERLAY INFO */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-3 rounded z-10">
        <h4 className="font-semibold text-white">{film.title}</h4>
        <p className="text-gray-400 text-xs mt-1">{film.description}</p>
        
        <div className="mt-2">
          <StarRating rating={film.rating} />
        </div>

        <div className="flex gap-2 mt-3">
          <button className="bg-red-600 px-3 py-1 text-sm rounded hover:bg-red-700 transition flex-1">
            Regarder
          </button>
          <button className="bg-gray-700 px-3 py-1 text-sm rounded hover:bg-gray-600 transition">
            Info
          </button>
        </div>
      </div>

      {/* BADGES */}
      <div className="absolute top-2 left-2 flex gap-1">
        {film.isPremium && (
          <span className="bg-yellow-500 text-black text-xs px-2 py-1 rounded font-semibold">
            PREMIUM
          </span>
        )}
        <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
          {film.category}
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredFilms = films.filter((film) => {
    const matchesSearch = film.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Tous" || film.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="bg-black text-white min-h-screen">
      {/* NAVBAR */}
      <nav className="flex flex-col md:flex-row justify-between items-center p-5 border-b border-gray-800 gap-4">
        <h1 className="text-2xl font-bold text-red-600">
          NEW BEST CINEMA
        </h1>
        
        {/* SEARCH BAR */}
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Rechercher un film..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 text-white px-4 py-2 rounded-full border border-gray-700 focus:border-red-600 focus:outline-none transition"
          />
        </div>

        <div className="flex items-center gap-3">
          <button className="hover:text-gray-400 transition">Connexion</button>
          <button className="bg-red-600 px-4 py-1 rounded hover:bg-red-700 transition">
            S&apos;inscrire
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[60vh] flex items-center px-6">
        <div className="absolute inset-0">
          <Image
            src="https://via.placeholder.com/1200x600/1a1a2e/e94560?text=New+Best+Cinema"
            alt="Film"
            fill
            className="object-cover opacity-40"
          />
        </div>

        <div className="relative z-10 max-w-xl">
          <h2 className="text-4xl font-bold mb-4">
            Découvrez les meilleurs films Bubolais
          </h2>
          <p className="text-gray-300 mb-6">
            Regardez des extraits des meilleures séries et films gratuitement et débloquez les épisodes complets.
          </p>

          <div className="flex gap-3">
            <button className="bg-red-600 px-5 py-2 rounded hover:bg-red-700 transition">
              Regarder
            </button>
            <button className="bg-gray-700 px-5 py-2 rounded hover:bg-gray-600 transition">
              Plus d&apos;infos
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-6 mt-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                selectedCategory === category
                  ? "bg-red-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* FILMS GRID */}
      <section className="px-6 mt-8 pb-12">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">
            {selectedCategory === "Tous" ? "Tous les films" : selectedCategory}
          </h3>
          <span className="text-gray-400 text-sm">{filteredFilms.length} films</span>
        </div>

        {filteredFilms.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filteredFilms.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        )}

        {filteredFilms.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <span className="text-4xl block mb-4"></span>
            <p>Aucun film trouvé pour &quot;{searchQuery}&quot;</p>
          </div>
        )}
      </section>
    </main>
  );
}


