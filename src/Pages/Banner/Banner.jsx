import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Banner = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/movie")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.log(err));
  }, []);

  return (
   
    <div>
      <div className="w-full py-6 px-2 md:px-6 lg:px-12">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop={true}
        spaceBetween={20}
        breakpoints={{
          320: { slidesPreView: 1 },
          640: { slidesPreView: 1 },
          768: { slidesPreView: 1 },
          1024: { slidesPreView: 1 },
        }}
        // className="h-full"
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie._id}>
             <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg relative h-[400px] md:h-[450px] lg:h-[500px] transform transition-transform duration-300 hover:scale-105">
              {/* Poster Image */}
              <img
                src={movie.posterUrl || "https://via.placeholder.com/400x500"}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4 md:p-6">
                <h2 className="text-white text-lg md:text-2xl font-bold">
                  {movie.title}
                </h2>
                <p className="text-gray-300 text-sm md:text-base">
                  {movie.genre} | {movie.releaseYear}
                </p>
                <p className="text-yellow-400 font-semibold mt-1">
                  ⭐ {movie.rating}
                </p>
                <button className="mt-3 mx-auto px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800 shadow-lg transition duration-300 w-max">
                  Watch Now
                </button>
              </div>
            </div>
            {/* <div
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg relative h-[400px] md:h-[450px] lg:h-[500px] transform transition-transform duration-300 hover:scale-105"
              style={{ backgroundImage: `url(${movie.posterUrl})` }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="absolute bottom-10 left-10 text-white max-w-lg space-y-3">
                <h2 className="text-4xl font-bold">{movie.title}</h2>
                <p className="text-lg">
                  {movie.genre} | {movie.releaseYear}
                </p>
                <p className="text-md">Rating: {movie.rating}</p>
                <button className="px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800 shadow-lg transition duration-300">
                  Watch Now
                </button>
              </div>
            </div> */}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    </div>
  );
};

export default Banner;
