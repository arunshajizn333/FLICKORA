import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addSearchTerm } from "../../utils/reduxStore/aiSlice";

const RECOMMENDATIONS = [
  "I'm feeling happy",
  "Movies like Inception",
  "A mind-bending thriller",
  "Something uplifting",
];

const AIComponent = ({ onSelectPrompt, onOpenChat }) => {
  const [activePrompt, setActivePrompt] = useState(null);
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
      className="relative h-full w-full rounded-2xl overflow-hidden border border-purple-500/25 bg-gradient-to-b from-[#1c1338] via-[#120e24] to-[#0c0b18] shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-5 sm:p-6 flex flex-col items-center justify-center text-center select-none"
    >
      {/* Ambient top purple glow */}
      <div className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-purple-600/25 blur-3xl" />

      {/* Subtle corner accent */}
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-44 h-44 rounded-full bg-violet-700/10 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Custom Robot Mascot SVG with Sparkles */}
        <div className="relative mb-3 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-purple-500/25 blur-xl scale-110" />
          <svg
            className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] drop-shadow-[0_6px_18px_rgba(139,92,246,0.45)]"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Left & Right Sparkles */}
            <path
              d="M14 20L15.5 24.5L20 26L15.5 27.5L14 32L12.5 27.5L8 26L12.5 24.5L14 20Z"
              fill="#C084FC"
            />
            <path
              d="M66 16L67.2 19.8L71 21L67.2 22.2L66 26L64.8 22.2L61 21L64.8 19.8L66 16Z"
              fill="#A855F7"
            />
            <circle cx="62" cy="36" r="1.8" fill="#E9D5FF" fillOpacity="0.8" />

            {/* Antenna */}
            <path
              d="M40 16V23"
              stroke="#C4B5FD"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="40" cy="13.5" r="3.5" fill="#E9D5FF" />

            {/* Side Ear Pods */}
            <rect x="16" y="36" width="6" height="14" rx="3" fill="#A78BFA" />
            <rect x="58" y="36" width="6" height="14" rx="3" fill="#A78BFA" />

            {/* Robot Head */}
            <rect
              x="21"
              y="23"
              width="38"
              height="33"
              rx="14"
              fill="url(#robotHeadGrad)"
              stroke="#DDD6FE"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />

            {/* Visor Screen */}
            <rect
              x="26"
              y="30"
              width="28"
              height="18"
              rx="8"
              fill="#110B22"
            />

            {/* Happy Glowing Eyes */}
            <path
              d="M31.5 39C31.5 37.3 32.8 36 34.5 36C36.2 36 37.5 37.3 37.5 39"
              stroke="#E9D5FF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M42.5 39C42.5 37.3 43.8 36 45.5 36C47.2 36 48.5 37.3 48.5 39"
              stroke="#E9D5FF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Subtle Smile */}
            <path
              d="M36.5 43.5C37.5 44.8 42.5 44.8 43.5 43.5"
              stroke="#C084FC"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Base Neck / Collar */}
            <rect
              x="31"
              y="58"
              width="18"
              height="5"
              rx="2.5"
              fill="#8B5CF6"
              fillOpacity="0.65"
            />

            <defs>
              <linearGradient
                id="robotHeadGrad"
                x1="21"
                y1="23"
                x2="59"
                y2="56"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#F5F3FF" />
                <stop offset="0.55" stopColor="#DDD6FE" />
                <stop offset="1" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Heading & Subtitle */}
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Flickora{" "}
          <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
            AI
          </span>
        </h2>
        <p className="mt-1 text-xs sm:text-sm font-medium text-purple-200/75">
          Your personal movie assistant
        </p>

        {/* Description */}
        <p className="mt-2.5 text-xs sm:text-[13px] text-gray-400 leading-relaxed max-w-[290px]">
          Not sure what to watch? Tell me your mood, favourite movie or any idea,
          and I&apos;ll find the perfect movies for you.
        </p>

        {/* Primary CTA Button */}
        <button
          type="button"
          onClick={handleOpenChat}
          className="group mt-5 w-full max-w-[290px] flex items-center justify-center gap-2 bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] hover:from-[#9d74f7] hover:to-[#8b5cf6] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 sm:py-3 rounded-full shadow-[0_6px_24px_rgba(124,58,237,0.45)] hover:shadow-[0_8px_28px_rgba(139,92,246,0.6)] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          <svg
            className="w-4 h-4 text-purple-100 fill-current shrink-0"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
          </svg>
          <span>Chat with Flickora AI</span>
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
          {RECOMMENDATIONS.map((topic) => {
            const isSelected = activePrompt === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => handlePromptClick(topic)}
                className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-purple-500/25 border-purple-400/60 text-white shadow-[0_0_12px_rgba(168,85,247,0.25)]"
                    : "bg-white/[0.06] hover:bg-purple-500/15 border-white/10 hover:border-purple-400/40 text-gray-300 hover:text-white"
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
