import React, { use } from "react";
import { AuthContext } from "../../Auth/AuthContext";

const AddMovie = () => {
  const { user } = use(AuthContext);
  const handleSubmit = (event) => {
    event.preventDefault();
    const formdata = {
      category: event.target.category.value,
      title: event.target.title.value,
      genre: event.target.genre.value,
      posterUrl: event.target.posterUrl.value,
      plotSummary: event.target.plotSummary.value,
      email: event.target.email.value,

      releaseYear: 2010,
      director: "Christopher Nolan",
      cast: "Leonardo DiCaprio, Joseph Gordon-Levitt",
      rating: 8.8,
      duration: 148,
      language: "English",
      country: "USA",

      addedBy: user?.email,
    };

    console.log(formdata);

    fetch("http://localhost:3000/movie", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(formdata),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        event.target.reset(); // form reset
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="max-w-xl mx-auto bg-gray-300 shadow-lg rounded-lg p-6 my-2">
      <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-red-700 to-red-900">
        Add New Movie
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-2">
        <label className="font-medium text-left">Category</label>
        <select
          name="category"
          className="w-full p-2 border rounded-lg mb-4"
          required
        >
          <option value="">Select category</option>
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
          <option value="tamil">Tamil</option>
          <option value="bangla">Bangla</option>
        </select>

        <input
          type="text"
          name="title"
          placeholder="Title"
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="genre"
          placeholder="Genre"
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="posterUrl"
          placeholder="Poster URL"
          className="border p-2 rounded"
        />

        <textarea
          name="plotSummary"
          placeholder="Plot Summary"
          className="border p-2 rounded"
          rows="3"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          defaultValue={user?.email}
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800 shadow-lg transition duration-300"
        >
          Add Movie
        </button>
      </form>
    </div>
  );
};

export default AddMovie;
