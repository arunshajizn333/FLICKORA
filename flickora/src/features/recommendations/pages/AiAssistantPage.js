import React from "react";
import lang from "../../../utils/languageConstants";
import useAiAssistantSearch from "../hooks/useAiAssistantSearch";
import AiSearchBox from "../components/AiSearchBox";
import AiSpotlightCard from "../components/AiSpotlightCard";
import AiResultsShelf from "../components/AiResultsShelf";

const AiAssistantPage = () => {
  const t = lang.en;
  const {
    searchTerm,
    lastCompletedQuery,
    recommendedTitles,
    inputValue,
    setInputValue,
    selectedTitle,
    setSelectedTitle,
    error,
    isLoading,
    visibleMovies,
    spotlightMovie,
    handleSearch,
    handleSuggestionClick,
    handleRegenerate,
  } = useAiAssistantSearch();

  return (
    <div className="min-h-[calc(100vh-72px)] w-full bg-[#0b0c0e] text-[#f4f4f5] overflow-x-clip">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-9">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          <AiSearchBox
            t={t}
            inputValue={inputValue}
            setInputValue={setInputValue}
            searchTerm={searchTerm}
            canRegenerate={Boolean(
              lastCompletedQuery && lastCompletedQuery === inputValue.trim()
            )}
            isLoading={isLoading}
            error={error}
            onSubmit={handleSearch}
            onSuggestionClick={handleSuggestionClick}
            onRegenerate={handleRegenerate}
          />

          <AiSpotlightCard
            t={t}
            spotlightMovie={spotlightMovie}
            hasResults={visibleMovies.length > 0}
            isLoading={isLoading}
          />
        </section>

        <AiResultsShelf
          t={t}
          isLoading={isLoading}
          recommendedTitles={recommendedTitles}
          selectedTitle={selectedTitle}
          onSelectTitle={setSelectedTitle}
          visibleMovies={visibleMovies}
        />
      </div>
    </div>
  );
};

export default AiAssistantPage;
