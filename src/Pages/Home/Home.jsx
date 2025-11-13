import React from "react";
import Banner from "../Banner/Banner";

import TotalMovie from "../Totalmovie/TotalMovie";

import TopMovies from "../TopMovies/TopMovies";
import RecentlyAdded from "../RecentlyAdded/RecentlyAdded";
import GenreSection from "../GenreSection/GenreSection";
import About from "../About/About";
import AdvancedFilter from "../AdvancedFilter/AdvancedFilter";
import MyWatchlist from "../MyWatchlist/MyWatchlist";
import PhotoGalary from "./PhotoGalary/PhotoGalary";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <TotalMovie></TotalMovie>
      <GenreSection></GenreSection>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-2/3">
          <TopMovies />
        </div>
        <div className="lg:w-1/3">
          <PhotoGalary />
        </div>
      </div>

      <RecentlyAdded></RecentlyAdded>
      <GenreSection></GenreSection>
      <About></About>
      <AdvancedFilter></AdvancedFilter>
      <MyWatchlist></MyWatchlist>
    </div>
  );
};

export default Home;
