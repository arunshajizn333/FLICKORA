import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addSearchTerm } from "../../utils/reduxStore/aiSlice";
import lang from "../../utils/languageConstants";

const AIComponent = ({ onSelectPrompt, onOpenChat }) => {
  const [activePrompt, setActivePrompt] = useState(null);
  const pageLanguage = useSelector((store) => store.userSetting?.userLanguage || "en");
  const t = lang[pageLanguage] || lang.en;
  const recommendations = (t.ai.recommendations || []).slice(0, 3);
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
    <>
      {/* Mobile Compact Floating Pill (< sm) */}
      <button
        type="button"
        onClick={handleOpenChat}
        aria-label="Open Flickora AI Assistant"
        className="flex sm:hidden items-center gap-2 rounded-full bg-[#0b0c0e]/75 backdrop-blur-md border border-white/15 px-3.5 py-2 text-xs font-medium text-[#f4f4f5] shadow-[0_8px_24px_rgba(0,0,0,0.5)] cursor-pointer"
      >
        <span className="text-[#e85d3f]" aria-hidden="true">✦</span>
        <span>Flickora AI</span>
      </button>

      {/* Tablet & Desktop Floating Translucent Dialog (sm+) */}
      <aside
        aria-label="Flickora AI Assistant"
        className="hidden sm:flex w-[275px] md:w-[295px] rounded-xl bg-[#0b0c0e]/40 backdrop-blur-md border border-white/10 p-3.5 sm:p-4 flex-col gap-2.5 select-none shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-md bg-black/25 border border-white/10 flex items-center justify-center text-[#e85d3f] text-xs font-semibold shrink-0"
          >
            ✦
          </span>
          <div className="min-w-0">
            <span className="block text-[10px] uppercase tracking-wider text-[#d1d5db]/85">
              Flickora AI
            </span>
            <p className="text-xs font-semibold text-[#f4f4f5] leading-snug">
              {t.ai.subtitle}
            </p>
          </div>
        </div>

        {/* Cute Compact Prompt Pills */}
        <div className="flex flex-wrap gap-1.5">
          {recommendations.map((topic) => {
            const isSelected = activePrompt === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => handlePromptClick(topic)}
                className={`px-2 py-1 rounded-md text-[10px] leading-tight font-medium border transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-black/50 border-[#e85d3f] text-[#f4f4f5]"
                    : "bg-black/25 hover:bg-black/45 border-white/10 hover:border-white/25 text-[#e5e7eb] hover:text-[#f4f4f5]"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleOpenChat}
          className="group w-full inline-flex items-center justify-between gap-2 bg-black/30 hover:bg-black/50 text-[#f4f4f5] font-medium text-[11px] sm:text-xs px-3 py-2 rounded-md border border-white/10 hover:border-white/25 transition-colors cursor-pointer"
        >
          <span>{t.ai.chatCta}</span>
          <svg
            className="w-3.5 h-3.5 text-[#d1d5db] group-hover:text-[#f4f4f5] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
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
      </aside>
    </>
  );
};

export default AIComponent;
