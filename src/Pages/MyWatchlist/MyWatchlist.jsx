import React, { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";

const MyWatchlist = ({ useremail }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!useremail) {
      // setLoading(true);
      fetch(`http://localhost:3000/watchlist?addedBy=${useremail}`)
        .then((res) => res.json())
        .then((data) => {
          setMovies(data);
          setLoading(false);
          console.log("hlw movie world", data);
        });
    }
  }, [useremail]);

  const handleRemove = async (movieId) => {
    try {
      const res = await fetch("http://localhost:3000/watchlist", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ movieId }),
      });
      const data = await res.json();
      alert(data.message);
    } catch (err) {
      console.error("Failed to remove movie:", err);
      alert("Failed to remove movie");
    }
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <h2 className="text-2xl font-bold text-white mb-4">My Watchlist</h2>

      {loading && <p className="text-gray-300">Loading...</p>}
      {!loading && movies.length === 0 && (
        <p className="text-gray-300">Your watchlist is empty</p>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div key={movie._id} className="relative">
            <ProductCard movie={movie} useremail={useremail} />
            <button
              onClick={() => handleRemove(movie._id)}
              className="absolute top-2 right-2 px-2 py-1 bg-gray-800 hover:bg-gray-900 text-white rounded-full text-sm"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyWatchlist;
