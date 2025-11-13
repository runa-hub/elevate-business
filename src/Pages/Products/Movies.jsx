import React, { use, useState } from "react";
import { useLoaderData } from "react-router";
import ProductCard from "../ProductCard/ProductCard";
import { AuthContext } from "../../Auth/AuthContext";

const Movies = () => {
  const { user } = use(AuthContext);
  const data = useLoaderData();
  const [movies, setMovies] = useState(data);
  const [loading, setLoading] = useState(false);
  console.log("all movies", movies);
  const handleScearch = (e) => {
    e.preventDefault();
    const scearchText = e.target.scearch.value;
    console.log(scearchText);
    setLoading(true);
    fetch(`http://localhost:3000/scearch?scearch=${scearchText}`)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
        console.log("my scearch box", data);
      });
  };

  return (
    <div className="px-4 md:px-8 lg:px-16 py-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-red-700 to-red-900 mb-4 md:mb-0">
          All Movies
        </h1>

        <form onSubmit={handleScearch} className="flex w-full md:w-auto">
          <input
            type="search"
            name="scearch"
            placeholder="Search"
            className="input input-bordered rounded-l-full w-full md:w-64"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-r-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800"
          >
            Search
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies?.map((movie) => (
          <ProductCard key={movie.id} movie={movie} useremail={user?.email} />
        ))}
      </div>
    </div>
  );
};

export default Movies;
