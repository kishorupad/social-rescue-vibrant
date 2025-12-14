
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare, Phone } from 'lucide-react';
import AnimatedText from './AnimatedText';
import emailjs from '@emailjs/browser';
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from '@/contexts/LanguageContext';

const Contact: React.FC = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    platform: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.id || e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.platform || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // EmailJS configuration
      const serviceId = 'service_jq7348l';
      const templateId = 'template_a1gbi1d';
      const publicKey = '0R_if5QhNJpCDh7hx';

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        platform: formData.platform,
        message: formData.message,
      };

      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      console.log('Email sent successfully:', response);

      toast({
        title: "Success!",
        description: "Your message has been sent. I'll get back to you soon!",
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        platform: '',
        message: ''
      });
    } catch (error) {
      console.error('Error sending email:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact me directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const contactMethods = [
    {
      icon: <Phone className="h-10 w-10 text-green-400" />,
      title: 'Call Me',
      description: 'Speak directly about your issue',
      value: '+977 9843818304',
    },
    {
      icon: <Mail className="h-10 w-10 text-cyan-400" />,
      title: 'Email Me',
      description: 'Send details about your problem',
      value: 'kishorupadhyaya222@gmail.com',
    },
    {
      icon: <MessageSquare className="h-10 w-10 text-pink-400" />,
      title: 'Live Chat',
      description: 'Chat with me directly',
      value: 'Available 7am-10pm NPT',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-[#1a0a2e] to-[#0a0614]">
      <div className="container mx-auto">
        <AnimatedText 
          text={t('contact.title')} 
          className="section-heading bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        />
        <AnimatedText 
          text={t('contact.subtitle')} 
          className="section-subheading text-gray-300"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="lg:col-span-2">
            <Card className="bg-gradient-to-br from-[#1a0a2e] to-[#16213e] border-purple-500/30 shadow-xl shadow-purple-500/10">
              <CardContent className="p-6 md:p-8">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-cyan-400">
                        {t('contact.name')}
                      </label>
                      <Input 
                        id="name" 
                        placeholder="John Doe" 
                        className="border-cyan-500/30 bg-[#0a0614]/50 text-white placeholder:text-gray-500 focus:border-cyan-400 focus:ring-cyan-400/20"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-pink-400">
                        {t('contact.email')}
                      </label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="john@example.com" 
                        className="border-pink-500/30 bg-[#0a0614]/50 text-white placeholder:text-gray-500 focus:border-pink-400 focus:ring-pink-400/20"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-green-400">
                      {t('contact.phone')}
                    </label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="+977 9843818304" 
                      className="border-green-500/30 bg-[#0a0614]/50 text-white placeholder:text-gray-500 focus:border-green-400 focus:ring-green-400/20"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="platform" className="text-sm font-medium text-yellow-400">
                      {t('contact.platform')}
                    </label>
                    <select 
                      id="platform"
                      name="platform"
                      className="w-full rounded-md border border-yellow-500/30 bg-[#0a0614]/50 py-2 px-3 text-white focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400/20"
                      value={formData.platform}
                      onChange={handleChange}
                      required
                    >
                      <option value="">{t('contact.platform.select')}</option>
                      <option value="facebook">Facebook</option>
                      <option value="instagram">Instagram</option>
                      <option value="youtube">YouTube</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-purple-400">
                      {t('contact.message')}
                    </label>
                    <Textarea 
                      id="message" 
                      placeholder={t('contact.message.placeholder')} 
                      className="min-h-[120px] border-purple-500/30 bg-[#0a0614]/50 text-white placeholder:text-gray-500 focus:border-purple-400 focus:ring-purple-400/20"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 hover:from-purple-400 hover:via-pink-400 hover:to-cyan-400 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? t('contact.sending') : t('contact.submit')}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-4">
            {contactMethods.map((method, index) => (
              <Card 
                key={index} 
                className="bg-gradient-to-br from-[#1a0a2e] to-[#16213e] border-purple-500/30 overflow-hidden transition-all hover:shadow-lg hover:shadow-cyan-500/20 hover:border-cyan-500/50"
              >
                <CardContent className="p-6 flex items-start">
                  <div className="mr-4 mt-1">
                    {method.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-white">{method.title}</h3>
                    <p className="text-sm text-gray-400 mb-2">{method.description}</p>
                    <p className="font-medium bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">{method.value}</p>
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
