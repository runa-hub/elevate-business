import React, { useState, useEffect } from "react";
import { Link } from "react-router";

const genres = ["Action", "Drama", "Comedy", "Sci-Fi", "Horror", "Thriller"];

const GenreSection = () => {
  const [selectedGenre, setSelectedGenre] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = (genre = "") => {
    setLoading(true);
    setError("");
    const url = genre
      ? `http://localhost:3000/movie?genre=${genre}`
      : "http://localhost:3000/movie";

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Server error");
        return res.json();
      })
      .then((data) => setMovies(data))
      .catch((err) => {
        console.error(err);
        setError("Failed to load movies");
      })
      .finally(() => setLoading(false));
  };

  
  useEffect(() => {
    fetchMovies();
  }, []);

 
  const handleGenreClick = (genre) => {
    setSelectedGenre(genre);
    fetchMovies(genre);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Genres</h2>

      <div className="flex flex-wrap gap-4 mb-6">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => handleGenreClick(genre)}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              selectedGenre === genre
                ? "bg-red-700 text-white"
                : "bg-gray-700 text-gray-200 hover:bg-red-600 hover:text-white"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {loading && <p className="text-gray-300">Loading movies...</p>}

      <div className="grid md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie._id}
            className="bg-black p-4 rounded-lg shadow hover:scale-105 transition-transform duration-300"
          >
            <img
              src={movie.posterUrl || "https://via.placeholder.com/200"}
              alt={movie.title}
              className="rounded mb-3 h-60 w-full object-cover"
            />
            <h3 className="text-white font-semibold text-lg">{movie.title}</h3>
            <p className="text-red-400 font-bold mb-3">⭐ {movie.rating}</p>
            <Link
              to={`/movies/${movie._id}`}
              className="mt-2 block px-6 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800 shadow-lg text-center transition duration-300"
            >
              Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenreSection;
