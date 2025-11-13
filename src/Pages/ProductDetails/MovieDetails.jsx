import React, { useState, useEffect, useContext } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../../Auth/AuthContext";

const MovieDetails = () => {
  const movie = useLoaderData();
  const { user } = useContext(AuthContext);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [myMovies, setMyMovies] = useState([]);

  if (!movie) {
    return <p className="text-center mt-10">Movie not found!</p>;
  }

  const isOwner = user?.email?.toLowerCase() === movie.addedBy?.toLowerCase();

 
  useEffect(() => {
    if (isModalOpen && user?.email) {
      fetch("http://localhost:3000/movie")
        .then((res) => res.json())
        .then((data) => {
          const userMovies = data.filter(
            (m) => m.addedBy?.toLowerCase() === user.email.toLowerCase()
          );
          setMyMovies(userMovies);
        })
        .catch((err) => console.error(err));
    }
  }, [isModalOpen, user?.email]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      try {
        const res = await fetch(`http://localhost:3000/movie/${id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        alert("Movie deleted successfully!");
      
        setMyMovies(myMovies.filter((m) => m._id !== id));
        console.log("Deleted:", data);
      } catch (err) {
        console.error(err);
        alert("Failed to delete movie.");
      }
    }
  };

  const handleEdit = (id) => {
    window.location.href = `/edit-movie/${id}`;
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-2xl mt-6">
      <div className="flex flex-col md:flex-row gap-6">
        {movie.posterUrl && (
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full md:w-1/3 rounded-lg shadow-md"
          />
        )}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-4">{movie.title}</h2>

          <p>
            <strong>Genre:</strong> {movie.genre}
          </p>
          <p>
            <strong>Category:</strong> {movie.category}
          </p>
          <p>
            <strong>Release Year:</strong> {movie.releaseYear}
          </p>
          <p>
            <strong>Director:</strong> {movie.director}
          </p>
          <p>
            <strong>Cast:</strong> {movie.cast}
          </p>
          <p>
            <strong>Rating:</strong> {movie.rating}
          </p>
          <p>
            <strong>Duration:</strong> {movie.duration} min
          </p>
          <p>
            <strong>Language:</strong> {movie.language}
          </p>
          <p>
            <strong>Country:</strong> {movie.country}
          </p>
          <p>
            <strong>Added By:</strong> {movie.addedBy}
          </p>
          <p className="mt-4">
            <strong>Plot Summary:</strong> {movie.plotSummary}
          </p>

          {isOwner && (
            <div className="mt-6 flex gap-4">
              <button
                onClick={() => handleEdit(movie._id)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(movie._id)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                My Collection
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-lg w-full relative shadow-lg">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white rounded"
            >
              X
            </button>
            <h3 className="text-xl font-bold mb-4">My Movie Collection</h3>

            {myMovies.length === 0 ? (
              <p>You haven't added any movies yet.</p>
            ) : (
              <ul className="space-y-2 max-h-80 overflow-y-auto">
                {myMovies.map((m) => (
                  <li
                    key={m._id}
                    className="border p-2 rounded flex justify-between items-center"
                  >
                    <span>
                      {m.title} ({m.releaseYear})
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(m._id)}
                        className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(m._id)}
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
