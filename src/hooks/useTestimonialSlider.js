import { useEffect, useMemo, useRef, useState } from "react";

const getCardsPerView = (width) => {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
};

export const useTestimonialSlider = (totalItems) => {
  const [index, setIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const touchStartX = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(getCardsPerView(window.innerWidth));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(totalItems - cardsPerView, 0);

  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (maxIndex === 0) return undefined;

    const interval = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [maxIndex]);

  const pages = useMemo(
    () => Array.from({ length: maxIndex + 1 }, (_, pageIndex) => pageIndex),
    [maxIndex]
  );

  const handlePrev = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  const handleNext = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current == null) return;

    const deltaX = touchStartX.current - event.changedTouches[0].clientX;
    if (deltaX > 50) handleNext();
    if (deltaX < -50) handlePrev();
    touchStartX.current = null;
  };

  return {
    index,
    setIndex,
    cardsPerView,
    pages,
    handlePrev,
    handleNext,
    handleTouchStart,
    handleTouchEnd,
  };
};
