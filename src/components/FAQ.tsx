import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedText from './AnimatedText';
import { useLanguage } from '@/contexts/LanguageContext';

const FAQ: React.FC = () => {
  const { t } = useLanguage();
  const faqs = [
    {
      question: "How long does account recovery take?",
      answer: "Most account recoveries are completed within 24-72 hours. However, complex cases may take up to 7 days depending on the platform's response time and the severity of the compromise."
    },
    {
      question: "What information do you need from me?",
      answer: "I'll need basic account details such as your username/email, approximate date of account creation, recent activity history, and any verification methods you previously set up. All information is kept strictly confidential."
    },
    {
      question: "What is your success rate?",
      answer: "I maintain a 98% success rate across all platforms. Facebook and Instagram recoveries have particularly high success rates. In rare cases where recovery isn't possible, you'll receive a full refund."
    },
    {
      question: "Do I need to pay upfront?",
      answer: "I offer flexible payment options. For most cases, 50% is required upfront to begin the recovery process, with the remaining 50% due upon successful account restoration. Emergency cases may have different terms."
    },
    {
      question: "Which platforms do you support?",
      answer: "I specialize in Facebook, Instagram, YouTube, Twitter/X, TikTok, LinkedIn, and other major social media platforms. If you have a different platform, contact me to discuss your case."
    },
    {
      question: "Is my data safe with you?",
      answer: "Absolutely. I follow strict security protocols and never store sensitive information longer than necessary. All communication is encrypted, and your privacy is my top priority."
    },
    {
      question: "What if my account cannot be recovered?",
      answer: "In the rare event that recovery isn't possible, you will receive a full refund of your payment. I only charge for successful recoveries."
    },
    {
      question: "Can you help prevent future hacks?",
      answer: "Yes! After recovery, I provide comprehensive security consultation including two-factor authentication setup, password management tips, and ongoing security best practices to protect your account."
    },
    {
      question: "Do you work with business/verified accounts?",
      answer: "Yes, I have extensive experience recovering business accounts, verified profiles, and accounts with large followings. These cases receive priority attention due to their critical nature."
    },
    {
      question: "How do I get started?",
      answer: "Simply fill out the contact form below or reach out via WhatsApp. I'll respond within hours to assess your case and begin the recovery process immediately."
    }
  ];

  return (
    <section id="faq" className="section-padding bg-gradient-to-b from-[#1a0a2e] to-[#0a0614]">
      <div className="container mx-auto max-w-4xl">
        <AnimatedText 
          text={t('faq.title')} 
          className="section-heading bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        />
        <AnimatedText 
          text={t('faq.subtitle')} 
          className="section-subheading text-gray-300"
          delay={100}
        />
        
        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-purple-500/30 rounded-lg px-6 bg-gradient-to-r from-purple-900/20 to-cyan-900/20 hover:border-cyan-500/50 transition-all"
              >
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="font-semibold text-white">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
