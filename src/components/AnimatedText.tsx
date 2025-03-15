
import React from 'react';
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  animation?: string;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className,
  delay = 0,
  animation = 'animate-fade-in'
}) => {
  return (
    <div 
      className={cn(className, animation)} 
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      {text}
    </div>
  );
};

export default AnimatedText;
