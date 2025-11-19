import React from 'react';
import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Isabella Rossi",
      role: "Fashion Editor",
      avatar: "https://i.pravatar.cc/150?img=5",
      quote: "Atelier Luxe transformed my wardrobe with pieces that are both timeless and contemporary. The craftsmanship is unparalleled, and every garment tells a story of elegance.",
      rating: 5
    },
    {
      id: 2,
      name: "Sophia Laurent",
      role: "Creative Director",
      avatar: "https://i.pravatar.cc/150?img=9",
      quote: "I've never experienced such personalized service. The bespoke consultation process was exceptional, and the final pieces exceeded all my expectations. True luxury.",
      rating: 5
    },
    {
      id: 3,
      name: "Victoria Chen",
      role: "Entrepreneur",
      avatar: "https://i.pravatar.cc/150?img=24",
      quote: "The attention to detail is extraordinary. Each piece from Atelier Luxe is an investment in quality and style that transcends seasonal trends.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Client Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover what our discerning clients say about their experience with Atelier Luxe
          </p>
        </div>

        {/* Carousel-Style Layout: Center card larger */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 lg:transform lg:scale-95">
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="mb-6">
                <Image
                  src={testimonials[0].avatar}
                  alt={testimonials[0].name}
                  width={80}
                  height={80}
                  className="w-20 h-20 rounded-full object-cover border-4 border-gray-100"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[0].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic text-lg mb-6 leading-relaxed">
                "{testimonials[0].quote}"
              </p>

              {/* Name & Role */}
              <div>
                <p className="font-bold text-gray-900 text-xl mb-1">
                  {testimonials[0].name}
                </p>
                <p className="text-gray-500 text-sm uppercase tracking-wider">
                  {testimonials[0].role}
                </p>
              </div>
            </div>
          </div>

          {/* Center Card - Featured/Larger */}
          <div className="bg-white rounded-2xl shadow-xl p-10 hover:shadow-2xl transition-shadow duration-300 lg:transform lg:scale-105 border-2 border-gray-900">
            <div className="flex flex-col items-center text-center">
              {/* Avatar - Larger */}
              <div className="mb-8">
                <Image
                  src={testimonials[1].avatar}
                  alt={testimonials[1].name}
                  width={100}
                  height={100}
                  className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-gray-900"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-8">
                {[...Array(testimonials[1].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-3xl">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic text-xl mb-8 leading-relaxed">
                "{testimonials[1].quote}"
              </p>

              {/* Name & Role */}
              <div>
                <p className="font-bold text-gray-900 text-2xl mb-2">
                  {testimonials[1].name}
                </p>
                <p className="text-gray-500 text-sm uppercase tracking-wider">
                  {testimonials[1].role}
                </p>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 lg:transform lg:scale-95">
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="mb-6">
                <Image
                  src={testimonials[2].avatar}
                  alt={testimonials[2].name}
                  width={80}
                  height={80}
                  className="w-20 h-20 rounded-full object-cover border-4 border-gray-100"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[2].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic text-lg mb-6 leading-relaxed">
                "{testimonials[2].quote}"
              </p>

              {/* Name & Role */}
              <div>
                <p className="font-bold text-gray-900 text-xl mb-1">
                  {testimonials[2].name}
                </p>
                <p className="text-gray-500 text-sm uppercase tracking-wider">
                  {testimonials[2].role}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg mb-6">
            Join our community of satisfied clients
          </p>
          <button className="bg-gray-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition-colors duration-300">
            Book Your Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
