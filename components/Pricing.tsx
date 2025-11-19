"use client";

import { Check, Star, Crown, Shield, Sparkles, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const features = [
    { icon: Crown, text: "Unlimited haute couture design consultations" },
    { icon: Sparkles, text: "Premium fabric selection & sourcing" },
    { icon: Shield, text: "Lifetime garment care & alterations" },
    { icon: Star, text: "Exclusive seasonal collection previews" },
    { icon: Check, text: "Personal style portfolio & lookbook" },
    { icon: Check, text: "Priority booking for special occasions" },
    { icon: Check, text: "Complimentary accessories styling" },
    { icon: Check, text: "VIP atelier access & private fittings" },
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gray-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-200 rounded-full blur-3xl opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4 text-yellow-400" />
            <span>Exclusive Membership</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Elevate Your Wardrobe
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join our exclusive atelier membership for unparalleled access to bespoke fashion excellence
          </p>
        </div>

        {/* Main Pricing Card - Hero Layout */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left Side - Price & CTA */}
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-10 left-10 w-32 h-32 border border-white rounded-full"></div>
                  <div className="absolute bottom-10 right-10 w-40 h-40 border border-white rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white rounded-full"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-8">
                    <Crown className="w-4 h-4" />
                    <span>BEST VALUE</span>
                  </div>
                  
                  <div className="mb-8">
                    <div className="text-gray-400 text-lg font-medium mb-2">Monthly Membership</div>
                    <div className="flex items-start justify-center gap-1 mb-3">
                      <span className="text-3xl text-white font-bold mt-3">$</span>
                      <span className="text-8xl md:text-9xl font-bold text-white leading-none tracking-tight">29</span>
                    </div>
                    <div className="text-gray-400 text-base">
                      per month, billed monthly
                    </div>
                  </div>

                  <button className="w-full bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-3 group mb-6">
                    <span>Start Your Journey</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center justify-center gap-6 text-gray-400 text-sm">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>Cancel anytime</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>No hidden fees</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Features */}
              <div className="p-12 bg-white">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Everything Included</h3>
                <p className="text-gray-600 mb-8">Your complete couture experience</p>
                
                <div className="space-y-5">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    const isPremium = index < 4;
                    
                    return (
                      <div key={index} className="flex items-start gap-4 group">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                          isPremium 
                            ? 'bg-gray-900 text-yellow-400' 
                            : 'bg-gray-100 text-gray-700'
                        } group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 pt-1">
                          <p className={`${
                            isPremium 
                              ? 'text-gray-900 font-semibold' 
                              : 'text-gray-700 font-medium'
                          }`}>
                            {feature.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Trust Badge */}
                <div className="mt-10 pt-8 border-t border-gray-200">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Shield className="w-5 h-5 text-gray-400" />
                    <span>30-day money-back guarantee. No questions asked.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Trust Elements */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-gray-400 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-gray-500 border-2 border-white"></div>
              </div>
              <span><strong className="text-gray-900">500+</strong> exclusive members</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span><strong className="text-gray-900">4.9/5</strong> member satisfaction</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-gray-400" />
              <span>Join the elite fashion circle</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
