import React, { useState, useEffect } from "react";

const genresList = ["Action", "Drama", "Comedy", "Horror", "Sci-Fi", "Romance"];

const AdvancedFilter = () => {
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [maxRating, setMaxRating] = useState(10);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenreChange = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
    console.log("filter genere");
  };

  const fetchFilteredMovies = async () => {
    setLoading(true);

    const min = Number(minRating) || 0;
    const max = Number(maxRating) || 10;

    let queryArr = [];
    if (selectedGenres.length > 0) {
      queryArr.push(`genres=${selectedGenres.join(",")}`);
    }
    queryArr.push(`minRating=${min}&maxRating=${max}`);
    const query = queryArr.join("&");

    try {
      const res = await fetch(`http://localhost:3000/movies/filter?${query}`);
      if (!res.ok) {
        console.error("Server error");
        setMovies([]);
      } else {
        const data = await res.json();
        setMovies(data);
        console.log("movies from api", data);
      }
    } catch (err) {
      console.error(err);
      setMovies([]);
    }

    setLoading(false);
    console.log("Query URL:", `http://localhost:3000/movies/filter?${query}`);
  };

  useEffect(() => {
    fetchFilteredMovies();
  }, [selectedGenres, minRating, maxRating]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Advanced Filtering</h2>

      <div className="mb-4 flex flex-wrap gap-3">
        {genresList.map((genre) => (
          <label key={genre} className="flex items-center gap-2 text-white">
            <input
              type="checkbox"
              checked={selectedGenres.includes(genre)}
              onChange={() => handleGenreChange(genre)}
              className="accent-red-500"
            />
            {genre}
          </label>
        ))}
      </div>

      <div className="mb-6 flex items-center gap-4 text-white">
        <div>
          <label>Min Rating:</label>
          <input
            type="number"
            min="0"
            max="10"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))} // ✅ convert to number
            className="ml-2 px-2 py-1 rounded bg-gray-800 text-white w-16"
          />
        </div>
        <div>
          <label>Max Rating:</label>
          <input
            type="number"
            min="0"
            max="10"
            value={maxRating}
            onChange={(e) => setMaxRating(Number(e.target.value))} // ✅ convert to number
            className="ml-2 px-2 py-1 rounded bg-gray-800 text-white w-16"
          />
        </div>
      </div>
      <button
        onClick={fetchFilteredMovies}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold shadow"
      >
        Scearch Movie
      </button>

      <div className="grid md:grid-cols-3 gap-6">
        {loading && <p className="text-gray-300">Loading movies...</p>}
        {!loading && movies.length === 0 && (
          <p className="text-gray-300">No movies found</p>
        )}
        {movies.map((movie) => (
          <div
            key={movie._id}
            className="bg-black p-4 rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 "
          >
            <img
              src={movie.posterUrl || "https://via.placeholder.com/200"}
              alt={movie.title}
              className="rounded mb-3 h-60 w-full object-cover"
            />
            <h3 className="text-white font-semibold text-lg">{movie.title}</h3>
            <p className="text-red-400 font-bold mb-3">⭐ {movie.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvancedFilter;
