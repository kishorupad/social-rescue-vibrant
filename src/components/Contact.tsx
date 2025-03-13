
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare, Phone } from 'lucide-react';
import AnimatedText from './AnimatedText';

const contactMethods = [
  {
    icon: <Phone className="h-10 w-10 text-navy-600" />,
    title: 'Call Me',
    description: 'Speak directly about your issue',
    value: '+1 (555) 123-4567',
  },
  {
    icon: <Mail className="h-10 w-10 text-navy-600" />,
    title: 'Email Me',
    description: 'Send details about your problem',
    value: 'help@socialrescue.com',
  },
  {
    icon: <MessageSquare className="h-10 w-10 text-navy-600" />,
    title: 'Live Chat',
    description: 'Chat with me directly',
    value: 'Available 9am-6pm EST',
  },
];

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-white to-navy-50 py-24">
      <div className="container mx-auto">
        <AnimatedText 
          text="Get in Touch" 
          className="section-heading text-navy-800"
        />
        <AnimatedText 
          text="Let me help you recover your account" 
          className="section-subheading text-navy-600"
          delay={100}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="lg:col-span-2">
            <Card className="glass-card border-0 shadow-sm">
              <CardContent className="p-6 md:p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-navy-700">
                        Your Name
                      </label>
                      <Input 
                        id="name" 
                        placeholder="John Doe" 
                        className="border-navy-200 focus:border-navy-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-navy-700">
                        Your Email
                      </label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="john@example.com" 
                        className="border-navy-200 focus:border-navy-500"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="platform" className="text-sm font-medium text-navy-700">
                      Platform
                    </label>
                    <select 
                      id="platform" 
                      className="w-full rounded-md border border-navy-200 py-2 px-3 text-navy-700 focus:border-navy-500 focus:outline-none focus:ring-1 focus:ring-navy-500"
                    >
                      <option value="">Select a platform</option>
                      <option value="facebook">Facebook</option>
                      <option value="instagram">Instagram</option>
                      <option value="youtube">YouTube</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-navy-700">
                      Describe Your Issue
                    </label>
                    <Textarea 
                      id="message" 
                      placeholder="Please provide details about your account issue..." 
                      className="min-h-[120px] border-navy-200 focus:border-navy-500"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-navy-600 hover:bg-navy-700 transition-colors"
                  >
                    Submit Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-4">
            {contactMethods.map((method, index) => (
              <Card 
                key={index} 
                className="glass-card border-0 overflow-hidden transition-all hover:shadow-md"
              >
                <CardContent className="p-6 flex items-start">
                  <div className="mr-4 mt-1">
                    {method.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-navy-800">{method.title}</h3>
                    <p className="text-sm text-navy-600 mb-2">{method.description}</p>
                    <p className="font-medium text-navy-700">{method.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
