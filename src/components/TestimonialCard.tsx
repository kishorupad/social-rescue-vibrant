
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ThumbsUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TestimonialCardProps {
  name: string;
  platform: string;
  testimonial: string;
  image: string;
  delay?: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  platform,
  testimonial,
  image,
  delay = 0
}) => {
  return (
    <div 
      className="opacity-0 animate-fade-in" 
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <Card className="glass-card h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg">
        <CardContent className="p-6 flex flex-col flex-grow">
          <div className="flex items-start mb-4">
            <div className="flex-shrink-0 mr-4">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 border-2 border-custom-lightblue">
                <img 
                  src={image || '/placeholder.svg'} 
                  alt={name} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">{name}</h3>
              <div className="flex items-center mt-1">
                <span className={cn(
                  "text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full",
                  platform === 'Facebook' ? "bg-custom-lightblue/30 text-custom-teal" :
                  platform === 'Instagram' ? "bg-purple-100 text-purple-800" :
                  platform === 'YouTube' ? "bg-red-100 text-red-800" :
                  "bg-gray-100 text-gray-800"
                )}>
                  {platform}
                </span>
                <ThumbsUp className="w-3.5 h-3.5 text-custom-green" />
              </div>
            </div>
          </div>
          <div className="mt-1 text-gray-600 flex-grow">
            <p className="relative pl-6 italic">
              <span className="absolute left-0 top-0 text-3xl text-custom-lightblue">"</span>
              {testimonial}
              <span className="text-3xl text-custom-lightblue">"</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TestimonialCard;
