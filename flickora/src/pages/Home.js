import React from "react";
import useHomeMovies from "../hooks/useHomeMovies";
import MainContainer from "../components/Home/MainContainer";
import SecondaryContainer from "../components/Home/SecondaryContainer";
import AIComponent from "../components/FlickoraGpt/AIComponent";

const Home = () => {
  useHomeMovies();

  return (
    <div className="flickora-home w-full max-w-[1600px] mx-auto text-[#f4f4f5] overflow-x-clip">
      <section className="w-full px-2 pt-5 sm:px-6 lg:px-10 pt-0 sm:pt-2">
        <MainContainer />
      </section>

      <section className="relative z-20 px-3 sm:px-6 lg:px-8 mt-8 sm:mt-10 pb-20 sm:pb-12">
        <SecondaryContainer />
      </section>

      {/* Fixed Translucent Flickora AI Dialog (Pinned Bottom-Right across Homepage) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <AIComponent />
      </div>
    </div>
  );
};

export default Home;
