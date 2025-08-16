import { useEffect, useRef } from "react";

type AnimationType = 'fade-in' | 'slide-in-left' | 'slide-in-right' | 'zoom-in' | 'bounce-in';

export function useScrollAnimation(animationType: AnimationType = 'fade-in') {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Add bounce effect for certain animations
            if (animationType === 'bounce-in') {
              entry.target.classList.add("bounce-in");
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (elementRef.current) {
      // Add the animation class
      elementRef.current.classList.add(animationType);
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [animationType]);

  return elementRef;
}
