import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../Auth/AuthContext";

const MyCollection = () => {
  const { user } = useContext(AuthContext);
  const [myMovies, setMyMovies] = useState([]);

  // Fetch logged-in user's movie
  useEffect(() => {
    if (user?.email) {
      fetch("http://localhost:3000/movie")
        .then((res) => res.json())
        .then((data) => {
          const userMovies = data.filter(
            (movie) => movie.addedBy?.toLowerCase() === user.email.toLowerCase()
          );
          setMyMovies(userMovies);
        })
        .catch((err) => console.error(err));
    }
  }, [user?.email]);

  // Delete movie
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      try {
        const res = await fetch(`http://localhost:3000/movie/${id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        alert("Movie deleted successfully!", data);
        setMyMovies(myMovies.filter((m) => m._id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete movie.");
      }
    }
  };

  // Edit movie
  const handleEdit = (id) => {
    window.location.href = `/edit-movie/${id}`;
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6">
      <div className="flex items-center mb-8 gap-4">
        {user?.photoURL && (
          <img
            src={user.photoURL}
            alt={user.displayName}
            className="w-16 h-16 rounded-full object-cover shadow"
          />
        )}
        <h2 className="text-3xl font-bold">{user?.displayName}'s Collection</h2>
      </div>

      {myMovies.length === 0 ? (
        <p className="text-gray-600">You haven't added any movies yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {myMovies.map((movie) => (
            <div
              key={movie._id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-3 flex flex-col"
            >
              {movie.posterUrl && (
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-48 object-cover rounded-md mb-3"
                />
              )}

              <h3 className="text-lg font-semibold">{movie.title}</h3>
              <p className="text-gray-600 text-sm">
                {movie.genre} | {movie.releaseYear}
              </p>

              <div className="mt-auto flex gap-2 pt-2">
                <button
                  onClick={() => handleEdit(movie._id)}
                  className="flex-1 px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(movie._id)}
                  className="flex-1 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCollection;
