
import React, { useEffect, useRef } from 'react';
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  once?: boolean;
  delay?: number;
  animation?: 'fade-in' | 'slide-in-left' | 'slide-in-right';
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className,
  once = true,
  delay = 0,
  animation = 'fade-in'
}) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add(animation === 'fade-in' ? 'animate-fade-in' : 
                                         animation === 'slide-in-left' ? 'animate-slide-in-left' : 
                                         'animate-slide-in-right');
            }, delay);
            
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            entry.target.classList.remove(animation === 'fade-in' ? 'animate-fade-in' : 
                                          animation === 'slide-in-left' ? 'animate-slide-in-left' : 
                                          'animate-slide-in-right');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [once, delay, animation]);

  return (
    <div 
      ref={elementRef} 
      className={cn("opacity-0", className)}
    >
      {text}
    </div>
  );
};

export default AnimatedText;
