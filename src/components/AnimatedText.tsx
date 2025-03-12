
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
  className
}) => {
  return (
    <div className={cn(className)}>
      {text}
    </div>
  );
};

export default AnimatedText;
