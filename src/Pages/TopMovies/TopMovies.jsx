import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const TopMovies = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      const res = await fetch("http://localhost:3000/top-rated");
      const data = await res.json();

      const topMovies = data.sort((a, b) => b.rating - a.rating).slice(0, 5);

      setMovies(topMovies);
    };

    loadMovies();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Top Rated Movies</h2>

      <div className="grid md:grid-cols-5 gap-4">
        {movies.length === 0 && (
          <p className="text-gray-300">Loading movies...</p>
        )}

        {movies.map((movie) => (
          <div key={movie._id} className="bg-black  p-4 rounded-lg shadow">
            <img
              src={movie.posterUrl || "https://via.placeholder.com/200"}
              alt={movie.title}
              className="rounded mb-2 h-48 w-full object-cover"
            />
            <h3 className="text-white font-semibold">{movie.title}</h3>
            <p className="text-red-400 font-bold">⭐ {movie.rating}</p>

            <Link
              to={`/movies/${movie._id}`}
              className="mt-4 block px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800 shadow-lg transition duration-300 text-center"
            >
              Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopMovies;
