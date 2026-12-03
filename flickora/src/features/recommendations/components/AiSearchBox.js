import React from "react";

const AiSearchBox = ({
  t,
  inputValue,
  setInputValue,
  searchTerm,
  canRegenerate,
  isLoading,
  error,
  onSubmit,
  onSuggestionClick,
  onRegenerate,
}) => {
  return (
    <div className="lg:col-span-6 bg-[#141518] border border-[#24262b] rounded-xl p-4 sm:p-6 lg:p-7 flex flex-col justify-center space-y-4 sm:space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f4f4f5] leading-tight tracking-tight">
          {t.aiPage.title}
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#9ca3af] leading-relaxed">
          {t.aiPage.description}
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
      >
        <input
          name="search"
          type="text"
          maxLength={300}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={t.aiSearchPlaceholder}
          required
          className="flex-1 bg-[#0b0c0e] text-xs sm:text-sm text-[#f4f4f5] placeholder-[#6b7280] rounded-md px-3.5 py-2.5 border border-[#24262b] focus:outline-none focus:border-[#4b5563] transition-colors"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="px-5 py-2.5 rounded-md bg-[#f4f4f5] hover:bg-white text-[#0b0c0e] text-xs sm:text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer shrink-0"
        >
          {isLoading ? "Searching…" : t.aiPage.buttonLabel}
        </button>

        {canRegenerate && (
          <button
            type="button"
            onClick={onRegenerate}
            disabled={isLoading}
            className="px-3.5 py-2.5 rounded-md bg-[#1a1c20] hover:bg-[#202227] border border-[#24262b] hover:border-[#4b5563] text-xs sm:text-sm font-medium text-[#d1d5db] hover:text-[#f4f4f5] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
          >
            Regenerate
          </button>
        )}
      </form>

      <div className="flex flex-wrap items-center gap-2">
        {t.aiPage.recommendations.map((topic) => {
          const isSelected = searchTerm === topic;
          return (
            <button
              key={topic}
              type="button"
              onClick={() => onSuggestionClick(topic)}
              disabled={isLoading}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer disabled:opacity-50 ${
                isSelected
                  ? "bg-[#1a1c20] border-[#e85d3f] text-[#f4f4f5]"
                  : "bg-[#1a1c20] hover:bg-[#202227] border-[#24262b] hover:border-[#4b5563] text-[#d1d5db] hover:text-[#f4f4f5]"
              }`}
            >
              {topic}
            </button>
          );
        })}
      </div>

      {error && (
        <div
          role="alert"
          className="bg-[#1f1214] border border-[#e85d3f]/40 text-[#fca5a5] text-xs sm:text-sm px-4 py-3 rounded-md"
        >
          {error}
        </div>
      )}
    </div>
  );
};

export default AiSearchBox;
