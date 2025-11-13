import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const RecentlyAdded = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const res = await fetch("http://localhost:3000/recently-added");
        const data = await res.json();
        setMovies(data);
      } catch (err) {
        console.error("Failed to fetch recently added movies:", err);
      }
    };

    loadMovies();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Recently Added</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {movies.length === 0 && (
          <p className="text-gray-300">Loading movies...</p>
        )}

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

export default RecentlyAdded;
