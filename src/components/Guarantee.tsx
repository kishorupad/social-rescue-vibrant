import React from 'react';
import { Shield, CheckCircle, DollarSign, Clock } from 'lucide-react';
import AnimatedText from './AnimatedText';
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from '@/contexts/LanguageContext';

const Guarantee: React.FC = () => {
  const { t } = useLanguage();
  const guarantees = [
    {
      icon: <CheckCircle className="h-12 w-12 text-green-400" />,
      title: "100% Money-Back Guarantee",
      description: "If I cannot recover your account, you get a full refund. No questions asked. I only charge for successful recoveries.",
      gradient: 'from-green-500/20 to-cyan-500/20',
      border: 'border-green-500/30'
    },
    {
      icon: <Clock className="h-12 w-12 text-yellow-400" />,
      title: "Fast Response Time",
      description: "I respond to all inquiries within 2-4 hours. Emergency cases receive immediate attention with priority processing.",
      gradient: 'from-yellow-500/20 to-orange-500/20',
      border: 'border-yellow-500/30'
    },
    {
      icon: <Shield className="h-12 w-12 text-cyan-400" />,
      title: "Confidentiality Guaranteed",
      description: "Your personal information and account details are kept strictly confidential. All data is encrypted and deleted after recovery.",
      gradient: 'from-cyan-500/20 to-blue-500/20',
      border: 'border-cyan-500/30'
    },
    {
      icon: <DollarSign className="h-12 w-12 text-pink-400" />,
      title: "Transparent Pricing",
      description: "No hidden fees. You'll know the exact cost upfront before I begin work on your case. Flexible payment options available.",
      gradient: 'from-pink-500/20 to-purple-500/20',
      border: 'border-pink-500/30'
    }
  ];

  return (
    <section id="guarantee" className="section-padding bg-gradient-to-b from-[#0a0614] to-[#1a0a2e]">
      <div className="container mx-auto">
        <AnimatedText 
          text={t('guarantee.title')} 
          className="section-heading bg-gradient-to-r from-green-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
        />
        <AnimatedText 
          text={t('guarantee.subtitle')} 
          className="section-subheading text-gray-300"
          delay={100}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-6xl mx-auto">
          {guarantees.map((item, index) => (
            <Card 
              key={index}
              className={`bg-gradient-to-br ${item.gradient} border ${item.border} transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group`}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#0a0614]/50 p-3 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Refund Policy Details */}
        <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-[#1a0a2e] to-[#16213e] p-8 rounded-2xl shadow-xl shadow-purple-500/10 border border-green-500/30">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent mb-6 text-center">Refund Policy</h3>
          <div className="space-y-4 text-gray-200">
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-400 mt-1 mr-3 flex-shrink-0" />
              <p><strong className="text-green-400">Full Refund:</strong> If your account cannot be recovered after all recovery attempts have been exhausted, you receive 100% of your payment back.</p>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-yellow-400 mt-1 mr-3 flex-shrink-0" />
              <p><strong className="text-yellow-400">Partial Refund:</strong> If you cancel the service before I begin working on your case, 80% refund is provided (20% covers initial assessment).</p>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-cyan-400 mt-1 mr-3 flex-shrink-0" />
              <p><strong className="text-cyan-400">No Refund:</strong> Once your account is successfully recovered and access is restored to you, the service is considered complete.</p>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-custom-teal mt-1 mr-3 flex-shrink-0" />
              <p><strong>Processing Time:</strong> Refunds are processed within 3-5 business days to your original payment method.</p>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-custom-lightblue/20 rounded-lg">
            <p className="text-sm text-gray-600 text-center">
              <strong>Note:</strong> This guarantee demonstrates my confidence in my ability to help you. 
              With a 98% success rate, most clients never need to request a refund.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
