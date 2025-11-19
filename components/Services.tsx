import React from 'react';
import { Sparkles, Layout, Users, Ruler } from 'lucide-react';

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Curated Fashion Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover exclusive collections and personalized styling services crafted for the modern luxury connoisseur
          </p>
        </div>

        {/* Bento Grid Layout - Mixed Sizes with Strategic Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Large Featured Card 1 - With Image */}
          <div className="md:col-span-2 md:row-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
            <div className="relative h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" 
                alt="Seasonal Collection" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-6 left-6 bg-gold-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                NEW SEASON
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gold-50 p-3 rounded-lg">
                  <Sparkles className="w-6 h-6 text-gold-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Seasonal Collections</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Explore our carefully curated seasonal collections featuring the latest trends from renowned designers. Each piece is hand-selected to embody timeless elegance and contemporary sophistication. From runway-inspired looks to versatile wardrobe essentials.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                  Hero showcase with editorial photography
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                  Exclusive designer collaborations
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-3"></span>
                  Interactive lookbook gallery experience
                </li>
              </ul>
            </div>
          </div>

          {/* Small Card 1 - Icon Only */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
            <div className="bg-gold-50 p-3 rounded-lg w-fit mb-4">
              <Layout className="w-7 h-7 text-gold-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Product Categories</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Advanced filtering system across women's wear, accessories, shoes, and bags with intuitive navigation.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Women's Wear</span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Accessories</span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Footwear</span>
            </div>
          </div>

          {/* Small Card 2 - Icon Only */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
            <div className="bg-gold-50 p-3 rounded-lg w-fit mb-4">
              <Users className="w-7 h-7 text-gold-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Style Profiles</h3>
            <p className="text-gray-600 leading-relaxed">
              Personalized customer profiles with AI-powered recommendations tailored to your unique style preferences and body type.
            </p>
          </div>

          {/* Large Featured Card 2 - With Image */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
            <div className="flex flex-col md:flex-row">
              <div className="relative md:w-2/5 h-56 md:h-auto overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" 
                  alt="Designer Collections" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 md:w-3/5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gold-50 p-3 rounded-lg">
                    <Ruler className="w-6 h-6 text-gold-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Expert Styling Services</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Comprehensive styling guidance including detailed size charts, professional styling tips, and personalized consultations to ensure the perfect fit and look for every occasion.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-l-2 border-gold-600 pl-4">
                    <div className="text-2xl font-bold text-gray-900">100+</div>
                    <div className="text-sm text-gray-600">Style Guides</div>
                  </div>
                  <div className="border-l-2 border-gold-600 pl-4">
                    <div className="text-2xl font-bold text-gray-900">24/7</div>
                    <div className="text-sm text-gray-600">Style Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Small Card 3 - Icon Only with Special Styling */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 text-white">
            <div className="bg-gold-600 bg-opacity-20 p-3 rounded-lg w-fit mb-4">
              <Sparkles className="w-7 h-7 text-gold-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">VIP Membership</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Exclusive access to pre-launch collections, private sales, and complimentary personal styling sessions.
            </p>
            <button className="text-gold-400 font-semibold hover:text-gold-300 transition-colors">
              Learn More →
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Ready to elevate your wardrobe with timeless pieces?
          </p>
          <button className="bg-gold-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gold-700 transition-colors shadow-lg hover:shadow-xl">
            Explore Collections
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;