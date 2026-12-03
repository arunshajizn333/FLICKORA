import { useEffect, useRef, useState } from "react";

/**
 * Manages delayed hover-preview anchor positioning and scroll/cleanup timers for MovieCards.
 */
const useCardHoverPreview = (disabled = false) => {
  const [anchorRect, setAnchorRect] = useState(null);
  const cardRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!anchorRect) return;
    const handleScroll = () => setAnchorRect(null);
    window.addEventListener("scroll", handleScroll, true);
    return () => window.removeEventListener("scroll", handleScroll, true);
  }, [anchorRect]);

  const clearTimers = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    if (disabled) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (anchorRect) return;

    openTimerRef.current = setTimeout(() => {
      if (cardRef.current) {
        setAnchorRect(cardRef.current.getBoundingClientRect());
      }
    }, 260);
  };

  const handleMouseLeave = () => {
    if (disabled) return;
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setAnchorRect(null);
    }, 140);
  };

  const handlePopupEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closePreview = () => setAnchorRect(null);

  return {
    cardRef,
    anchorRect,
    handleMouseEnter,
    handleMouseLeave,
    handlePopupEnter,
    closePreview,
  };
};

export default useCardHoverPreview;
