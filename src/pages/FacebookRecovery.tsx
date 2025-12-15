import React from 'react';
import { Shield, AlertTriangle, CheckCircle, Phone, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';

const FacebookRecovery: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0614] to-[#1a0a2e]">
      <SEOHead
        title="Facebook Account Hacked Nepal | Recover Hacked Facebook Account - Kishor Upadhyaya"
        description="Facebook account hacked in Nepal? Professional Facebook recovery service in Kathmandu. Get your hacked Facebook account back safely. 7+ years experience, 500+ accounts recovered. Expert help for Facebook hacking victims."
        keywords="facebook hacked nepal, recover hacked facebook account, facebook recovery nepal, facebook account hacked, how to recover hacked facebook, facebook hack recovery service, kathmandu facebook recovery, nepal facebook help, hacked facebook account recovery, facebook security expert nepal"
        canonicalUrl="https://kishorupadhyaya.com.np/facebook-recovery-nepal"
      />
      
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-500/30">
              <span className="text-sm font-medium text-blue-400">Facebook Recovery Service Nepal</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Facebook Account Hacked in Nepal?
            </h1>
            
            <p className="text-xl text-gray-300 mb-8">
              Don't panic. Your account can still be recovered. Professional help makes safe and fast recovery possible.
            </p>
          </div>
        </section>

        {/* Problem Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#1a0a2e] to-[#16213e] rounded-2xl p-8 border border-purple-500/30 shadow-xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
                Facebook Hacking in Nepal: How Serious Is This Problem?
              </h2>
              
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  Today in Nepal, <span className="text-cyan-400 font-semibold">hundreds of Facebook accounts get hacked every single day</span>. Kathmandu, Pokhara, Biratnagar, Butwal — this problem is growing everywhere.
                </p>
                
                <p>
                  Hackers have become extremely smart. They use phishing links, fake login pages, and malware to attack. Nepali users, especially business owners, influencers, and regular users — everyone is a target.
                </p>
                
                <p>
                  When your Facebook account gets hacked, your <span className="text-pink-400 font-semibold">personal photos, private messages, and contacts</span> are all at risk. Hackers send scam messages to your friends using your name.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Signs Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              How Do You Know Your Account Is Hacked?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: <AlertTriangle className="h-6 w-6 text-red-400" />, text: "Password doesn't work, can't login" },
                { icon: <AlertTriangle className="h-6 w-6 text-red-400" />, text: "Email or phone number has been changed" },
                { icon: <AlertTriangle className="h-6 w-6 text-red-400" />, text: "Profile picture or name has been changed" },
                { icon: <AlertTriangle className="h-6 w-6 text-red-400" />, text: "Posts, comments, or messages you didn't make" },
                { icon: <AlertTriangle className="h-6 w-6 text-red-400" />, text: "Friends say they received strange messages" },
                { icon: <AlertTriangle className="h-6 w-6 text-red-400" />, text: "Unknown ads running from your account" },
              ].map((item, index) => (
                <div key={index} className="flex items-start p-4 bg-gradient-to-r from-red-900/20 to-orange-900/20 rounded-xl border border-red-500/20">
                  {item.icon}
                  <span className="ml-3 text-gray-200">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Self-Recovery Fails */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#2d1f4e] to-[#1a0a2e] rounded-2xl p-8 border border-yellow-500/30">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-yellow-400">
                Why Is Self-Recovery So Difficult?
              </h2>
              
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  Most Nepali users first turn to YouTube videos or Google searches for help. But please remember:
                </p>
                
                <div className="bg-red-900/30 p-4 rounded-xl border border-red-500/30 my-6">
                  <p className="text-red-300 font-semibold text-center">
                    "Each hacking case is different. Trying random methods can permanently lock your account."
                  </p>
                </div>
                
                <p>
                  The internet is full of <span className="text-red-400 font-semibold">fake tools and scam websites</span> that promise "instant recovery." Using these makes the situation worse — your account gets permanently locked and data is lost.
                </p>
                
                <p>
                  Regular users find it difficult to understand Facebook's complex security system. Wrong steps can get your <span className="text-orange-400 font-semibold">account disabled</span>, making recovery impossible.
                </p>
                
                <div className="bg-blue-900/30 p-4 rounded-xl border border-blue-500/30 my-6">
                  <p className="text-blue-300 font-semibold text-center">
                    "Recovery depends on account history, activity, and security signals."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Professional Help */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-white">
              Why Is Professional Recovery Help Important?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Shield className="h-10 w-10 text-green-400" />,
                  title: "Safe Process",
                  description: "Expert recovers through proper channels, keeping your account safe"
                },
                {
                  icon: <CheckCircle className="h-10 w-10 text-cyan-400" />,
                  title: "Fast Recovery",
                  description: "No time wasted, experience makes the work faster"
                },
                {
                  icon: <AlertTriangle className="h-10 w-10 text-yellow-400" />,
                  title: "Data Protection",
                  description: "Personal data, photos, messages — everything stays protected"
                },
              ].map((item, index) => (
                <div key={index} className="text-center p-6 bg-gradient-to-br from-[#1a0a2e] to-[#16213e] rounded-xl border border-purple-500/30">
                  <div className="flex justify-center mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-green-900/30 to-cyan-900/30 rounded-xl border border-green-500/30">
              <p className="text-gray-200 text-lg text-center">
                I have been working in social media recovery in Nepal for <span className="text-cyan-400 font-semibold">7+ years</span>. 
                Kathmandu-based professional service with <span className="text-green-400 font-semibold">500+ accounts</span> successfully recovered.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-gradient-to-br from-[#1a0a2e] via-[#2d1f4e] to-[#16213e] rounded-2xl p-10 border border-purple-500/30 shadow-2xl shadow-purple-500/20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Ready to Recover Your Facebook Account?
              </h2>
              
              <p className="text-xl text-gray-300 mb-8">
                Stop worrying. Get professional help and safely recover your account today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <a href="tel:+9779843818304">
                  <Button className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white font-semibold px-8 py-6 text-lg">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now: +977 9843818304
                  </Button>
                </a>
                
                <a href="https://wa.me/9779843818304" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-semibold px-8 py-6 text-lg">
                    <MessageSquare className="mr-2 h-5 w-5" />
                    WhatsApp Message
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center text-gray-400">
                <Mail className="h-5 w-5 mr-2 text-cyan-400" />
                <span>kishorupadhyaya222@gmail.com</span>
              </div>
              
              <p className="mt-6 text-sm text-gray-500">
                Available 7 AM - 10 PM NPT • Kathmandu, Nepal
              </p>
            </div>
          </div>
        </section>

        {/* SEO FAQ Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-4">
              {[
                {
                  q: "How do I know if my Facebook account is hacked?",
                  a: "Common signs include: password not working, email or phone number changed, unfamiliar posts or messages, friends receiving spam from your account, and unknown login locations in your security settings."
                },
                {
                  q: "Can a hacked Facebook account be recovered?",
                  a: "Yes, in most cases a hacked Facebook account can be recovered with the right approach. The success depends on how quickly you act and the recovery method used. Professional help increases the chances significantly."
                },
                {
                  q: "How long does Facebook account recovery take?",
                  a: "Recovery time varies from 24 hours to several days depending on the complexity of the case, account history, and Facebook's verification process. Professional assistance can speed up this process."
                },
                {
                  q: "Is Facebook account recovery service available in Nepal?",
                  a: "Yes, professional Facebook account recovery service is available in Nepal. Kishor Upadhyaya provides expert recovery services from Kathmandu with 7+ years of experience and 500+ successful recoveries."
                },
                {
                  q: "What should I do immediately after my Facebook is hacked?",
                  a: "Don't panic or try random recovery methods. Avoid clicking suspicious links or using unknown recovery tools. Contact a professional recovery expert immediately to prevent permanent account loss."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-gradient-to-br from-[#1a0a2e] to-[#16213e] rounded-xl p-6 border border-purple-500/30">
                  <h3 className="text-lg font-semibold text-cyan-400 mb-2">{faq.q}</h3>
                  <p className="text-gray-300">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* JSON-LD FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How do I know if my Facebook account is hacked?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Common signs include: password not working, email or phone number changed, unfamiliar posts or messages, friends receiving spam from your account, and unknown login locations in your security settings."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can a hacked Facebook account be recovered?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, in most cases a hacked Facebook account can be recovered with the right approach. The success depends on how quickly you act and the recovery method used. Professional help increases the chances significantly."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How long does Facebook account recovery take?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Recovery time varies from 24 hours to several days depending on the complexity of the case, account history, and Facebook's verification process. Professional assistance can speed up this process."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is Facebook account recovery service available in Nepal?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, professional Facebook account recovery service is available in Nepal. Kishor Upadhyaya provides expert recovery services from Kathmandu with 7+ years of experience and 500+ successful recoveries."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What should I do immediately after my Facebook is hacked?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Don't panic or try random recovery methods. Avoid clicking suspicious links or using unknown recovery tools. Contact a professional recovery expert immediately to prevent permanent account loss."
                  }
                }
              ]
            })
          }}
        />
      </main>
      
      <Footer />
    </div>
  );
};

export default FacebookRecovery;
