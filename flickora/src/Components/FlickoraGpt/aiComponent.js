import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addSearchTerm } from "../../utils/reduxStore/aiSlice";
import lang from "../../utils/languageConstants";

const AIComponent = ({ onSelectPrompt, onOpenChat }) => {
  const [activePrompt, setActivePrompt] = useState(null);
  const pageLanguage = useSelector((store) => store.userSetting?.userLanguage || "en");
  const t = lang[pageLanguage] || lang.en;
  const recommendations = t.ai.recommendations;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlePromptClick = (topic) => {
    setActivePrompt(topic);
    dispatch(addSearchTerm(topic));
    if (onSelectPrompt) {
      onSelectPrompt(topic);
    } else {
      navigate("/AiAssistant");
    }
  };

  const handleOpenChat = () => {
    if (onOpenChat) {
      onOpenChat();
    } else {
      navigate("/AiAssistant");
    }
  };

  return (
    <aside
      aria-label="Flickora AI Assistant"
      className="relative h-full w-full rounded-xl overflow-hidden border border-[#1e2430] bg-[#131720] p-5 sm:p-6 flex flex-col items-center justify-center text-center select-none"
    >
      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Film-Ribbon "F" Logo Mark matching Flickora AI Film Ribbon Logo */}
        <div className="mb-3 flex flex-col items-center">
          <svg
            className="w-16 h-16 sm:w-[70px] sm:h-[70px] drop-shadow-[0_6px_18px_rgba(14,165,233,0.28)]"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="flickoraRibbonGrad"
                x1="16"
                y1="14"
                x2="86"
                y2="86"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#00e5ff" />
                <stop offset="50%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#0044cc" />
              </linearGradient>
              <linearGradient
                id="flickoraFoldGrad"
                x1="20"
                y1="40"
                x2="45"
                y2="88"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#002b80" />
              </linearGradient>
            </defs>

            {/* Vertical film ribbon stem */}
            <path
              d="M22 36C22 24 30 18 42 18V80L22 88V36Z"
              fill="url(#flickoraFoldGrad)"
            />

            {/* Top angled film-strip bar with 3 sprocket holes */}
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M22 36C22 22 32 16 46 15L86 10L74 33L40 36C30 37 24 41 22 48V36ZM42 20L52 19L50 27L40 28L42 20ZM58 18L68 17L66 25L56 26L58 18ZM73 16L81 15L79 23L71 24L73 16Z"
              fill="url(#flickoraRibbonGrad)"
            />

            {/* Middle sweeping ribbon bar */}
            <path
              d="M22 68C22 57 31 52 44 51L78 48L67 68L40 70C31 71 25 74 22 80V68Z"
              fill="url(#flickoraRibbonGrad)"
            />

            {/* Play triangle between top & middle bars */}
            <path
              d="M46 37L62 43.5L46 50V37Z"
              fill="#f1f5f9"
            />
          </svg>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#94a3b8]">
            FLICKORA
          </span>
        </div>

        {/* Heading & Subtitle */}
        <h2 className="font-cinema text-2xl sm:text-3xl text-[#f1f5f9] tracking-normal">
          Flickora <span className="text-[#38bdf8]">AI</span>
        </h2>
        <p className="mt-1 text-xs sm:text-sm font-medium text-[#cbd5e1]">
          {t.ai.subtitle}
        </p>

        {/* Description */}
        <p className="mt-2.5 text-xs sm:text-[13px] text-[#94a3b8] leading-relaxed max-w-[290px]">
          {t.ai.description}
        </p>

        {/* Primary CTA Button */}
        <button
          type="button"
          onClick={handleOpenChat}
          className="group mt-5 w-full max-w-[290px] flex items-center justify-center gap-2 bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] hover:from-[#38bdf8] hover:to-[#0ea5e9] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 sm:py-3 rounded-md transition-all cursor-pointer shadow-[0_6px_20px_rgba(2,132,199,0.35)]"
        >
          <span>{t.ai.chatCta}</span>
          <svg
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 12h14m-6-6l6 6-6 6"
            />
          </svg>
        </button>

        {/* Suggestion Prompt Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 max-w-[320px]">
          {recommendations.map((topic) => {
            const isSelected = activePrompt === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => handlePromptClick(topic)}
                className={`px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-medium border transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#0ea5e9]/15 border-[#38bdf8] text-[#f1f5f9]"
                    : "bg-[#0b0e14] hover:bg-[#1a202c] border-[#1e2430] hover:border-[#0284c7]/60 text-[#94a3b8] hover:text-[#f1f5f9]"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default AIComponent;
