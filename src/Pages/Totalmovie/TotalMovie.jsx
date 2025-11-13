import React, { useEffect, useState } from "react";

const TotalMovie = () => {
  const [stats, setStats] = useState({ movies: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const moviesRes = await fetch("http://localhost:3000/movie");
        const moviesData = await moviesRes.json();
        console.log("Movies Data:", moviesData);

        let usersData = [];
        try {
          const usersRes = await fetch("http://localhost:3000/user");
          usersData = await usersRes.json();
        } catch {
          console.log("Users API not found, skipping users count");
        }

        setStats({
          movies: moviesData.length,
          users: usersData.length || 0,
        });

        setLoading(false);
      } catch (err) {
        console.error("Error fetching statistics:", err);
        setLoading(false);
      }
    };

    loadData(); // ✅ Correct function name
  }, []);

  if (loading) return <p>Loading statistics...</p>;

  return (
    <div className="flex gap-6 p-6 bg-black rounded-lg shadow-md">
      <div className="flex-1 p-4 rounded-lg shadow text-center bg-gradient-to-r from-red-500 to-black">
        <h2 className="text-white font-semibold">Total Movies</h2>
        <p className="text-2xl font-bold text-white">{stats.movies}</p>
      </div>
      <div className="flex-1 p-4 rounded-lg shadow text-center bg-gradient-to-r from-red-500 to-black">
        <h2 className="text-white font-semibold">Total Users</h2>
        <p className="text-2xl font-bold text-white">{stats.users}</p>
      </div>
    </div>
  );
};

export default TotalMovie;
