import React from "react";

const About = () => {
  return (
    <div className="p-6 bg-gray-900 text-white rounded-lg shadow-lg mt-8">
      <h2 className="text-3xl font-bold mb-4">About MovieMaster Pro</h2>
      <p className="mb-4">
        MovieMaster Pro is a state-of-the-art movie platform that allows you to
        explore, rate, and track your favorite movies. With features like Top
        Rated movies, Recently Added, Genre filtering, and personalized
        recommendations, MovieMaster Pro brings the cinema experience to your
        fingertips.
      </p>

      <h3 className="text-2xl font-semibold mb-2">Features:</h3>
      <ul className="list-disc list-inside space-y-1">
        <li>Top Rated Movies</li>
        <li>Recently Added Movies</li>
        <li>Genre Filter & Search</li>
        <li>Personalized Recommendations</li>
        <li>User Accounts & Reviews</li>
      </ul>
    </div>
  );
};

export default About;
