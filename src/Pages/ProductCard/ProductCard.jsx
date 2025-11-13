import React from "react";
import { Link } from "react-router";

const ProductCard = ({ movie, useremail }) => {
  const { _id, title, posterUrl, genre, releaseYear, rating } = movie;

  const handleAddToWatchlist = () => {
    console.log("movie id", _id, useremail);
    const watchMovie = {
      ...movie,
      addedBy: useremail,
    };
    fetch("http://localhost:3000/watchlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(watchMovie),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("watchlist add", data);
        alert(data.message);
      });
    console.log("button click");
  };

  return (
    <div className="border rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition text-white">
      <div className="w-48 h-64 overflow-hidden rounded-lg mx-auto my-5">
        <img
          src={posterUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4">
        <h2 className="text-xl font-bold mb-1">{title}</h2>
        <p className="text-gray-600 mb-1">
          <span className="font-semibold">Genre:</span> {genre}
        </p>
        <p className="text-gray-600 mb-1">
          <span className="font-semibold">Release Year:</span> {releaseYear}
        </p>
        <p className="text-gray-600 mb-3">
          <span className="font-semibold">Rating:</span> {rating}
        </p>

        <div className="flex flex-col gap-2">
          <Link
            to={`/movies/${_id}`}
            className="px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800 shadow-lg transition duration-300 text-center"
          >
            Details
          </Link>

          <button
            onClick={handleAddToWatchlist}
            className="px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 hover:from-blue-800 hover:via-blue-900 hover:to-blue-950 shadow-lg transition duration-300 text-cente"
          >
            Add to Watchlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
