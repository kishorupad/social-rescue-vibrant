
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TestimonialCard from './TestimonialCard';
import AnimatedText from './AnimatedText';
import { Star, MessageCircle, ThumbsUp } from 'lucide-react';

const testimonials = {
  facebook: [
    {
      name: "Sarah Johnson",
      platform: "Facebook",
      testimonial: "I had lost access to my Facebook business page and was desperate. Within 48 hours, my account was recovered! Extremely professional service.",
      image: "/placeholder.svg"
    },
    {
      name: "Michael Thomas",
      platform: "Facebook",
      testimonial: "After trying for weeks to recover my hacked Facebook account, I found this service. The problem was resolved in just a few days. Highly recommended!",
      image: "/placeholder.svg"
    },
    {
      name: "Emma Wilson",
      platform: "Facebook",
      testimonial: "Someone hacked my Facebook and was messaging my friends. The recovery process was smooth and the additional security advice was invaluable.",
      image: "/placeholder.svg"
    },
  ],
  instagram: [
    {
      name: "James Rodriguez",
      platform: "Instagram",
      testimonial: "My Instagram business account with over 50K followers was hacked. This service helped me recover it quickly and secure it properly.",
      image: "/placeholder.svg"
    },
    {
      name: "Olivia Martinez",
      platform: "Instagram",
      testimonial: "I thought my Instagram account was gone forever after being hacked. The recovery process was professional and effective. Thank you!",
      image: "/placeholder.svg"
    },
    {
      name: "Daniel Lee",
      platform: "Instagram",
      testimonial: "After contacting Instagram support with no success, I turned to this service. My account was recovered within days. Excellent service!",
      image: "/placeholder.svg"
    },
  ],
  youtube: [
    {
      name: "Lisa Wang",
      platform: "YouTube",
      testimonial: "My YouTube channel was compromised and I was locked out. This service not only recovered my account but helped secure it better than before.",
      image: "/placeholder.svg"
    },
    {
      name: "Robert Johnson",
      platform: "YouTube",
      testimonial: "As a content creator, losing my YouTube channel was devastating. Thanks to this professional service, I got it back within a week!",
      image: "/placeholder.svg"
    },
    {
      name: "Jennifer Smith",
      platform: "YouTube",
      testimonial: "The assistance I received was outstanding. My YouTube channel is now restored and the security measures implemented give me peace of mind.",
      image: "/placeholder.svg"
    },
  ],
};

const Testimonials: React.FC = () => {
  // Calculate total number of reviews
  const totalReviews = Object.values(testimonials).flat().length;
  
  return (
    <section id="testimonials" className="section-padding">
      <div className="container mx-auto">
        <AnimatedText 
          text="Success Stories" 
          className="section-heading"
        />
        <AnimatedText 
          text="Real feedback from clients who recovered their accounts" 
          className="section-subheading"
          delay={100}
        />
        
        <div className="flex justify-center gap-8 mb-8">
          <div className="flex items-center bg-white px-4 py-3 rounded-lg shadow-sm">
            <Star className="text-yellow-500 w-5 h-5 mr-2" />
            <div>
              <div className="font-bold text-lg">5.0 Rating</div>
              <div className="text-xs text-gray-500">Based on client feedback</div>
            </div>
          </div>
          
          <div className="flex items-center bg-white px-4 py-3 rounded-lg shadow-sm">
            <MessageCircle className="text-blue-500 w-5 h-5 mr-2" />
            <div>
              <div className="font-bold text-lg">{totalReviews}+ Reviews</div>
              <div className="text-xs text-gray-500">From verified clients</div>
            </div>
          </div>
          
          <div className="flex items-center bg-white px-4 py-3 rounded-lg shadow-sm">
            <ThumbsUp className="text-green-500 w-5 h-5 mr-2" />
            <div>
              <div className="font-bold text-lg">98% Success</div>
              <div className="text-xs text-gray-500">Account recovery rate</div>
            </div>
          </div>
        </div>
        
        <Tabs defaultValue="facebook" className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="facebook">Facebook</TabsTrigger>
            <TabsTrigger value="instagram">Instagram</TabsTrigger>
            <TabsTrigger value="youtube">YouTube</TabsTrigger>
          </TabsList>
          
          <TabsContent value="facebook" className="focus-visible:outline-none focus-visible:ring-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.facebook.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  {...testimonial}
                  delay={index * 150}
                />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="instagram" className="focus-visible:outline-none focus-visible:ring-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.instagram.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  {...testimonial}
                  delay={index * 150}
                />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="youtube" className="focus-visible:outline-none focus-visible:ring-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.youtube.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  {...testimonial}
                  delay={index * 150}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Testimonials;
