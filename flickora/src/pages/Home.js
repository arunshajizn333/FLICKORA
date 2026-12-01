import React from "react";
import useHomeMovies from "../hooks/useHomeMovies";
import MainContainer from "../components/Home/MainContainer";
import SecondaryContainer from "../components/Home/SecondaryContainer";
import AIComponent from "../components/FlickoraGpt/AIComponent";

const Home = () => {
  useHomeMovies();

  return (
    <div className="w-full max-w-[1600px] mx-auto text-[#f1f5f9] overflow-x-clip">
      {/* Top Hero Grid: Featured Carousel (8 cols) + Flickora AI Card (4 cols) */}
      <section className="w-full px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          <div className="lg:col-span-8">
            <MainContainer />
          </div>
          <div className="lg:col-span-4">
            <AIComponent />
          </div>
        </div>
      </section>

      {/* Movie Lists */}
      <section className="relative z-20 px-3 sm:px-6 lg:px-8 mt-7 sm:mt-8 pb-12">
        <SecondaryContainer />
      </section>
    </div>
  );
};

export default Home;
