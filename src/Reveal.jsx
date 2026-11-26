import { useEffect, useRef, useState } from "react";

export default function Reveal({ children }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop watching once it has animated in
        }
      },
      { threshold: 0.15 }, // Triggers when 15% of the section is visible
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(25px)",
        transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
        backgroundColor: "transparent",
      }}
    >
      {children}
    </div>
  );
}
