import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=2940&auto=format&fit=crop"
          alt="Luxury Fashion"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            {/* Subtitle */}
            <div className="mb-6">
              <span className="inline-block text-yellow-500 text-sm md:text-base font-medium tracking-[0.3em] uppercase">
                Haute Couture Collection
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Timeless
              <br />
              Elegance
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              Discover our exclusive collection where artistry meets sophistication. 
              Each piece is meticulously crafted to embody luxury and grace.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#collections"
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-full text-base font-medium tracking-wide transition-all duration-300 shadow-2xl hover:shadow-yellow-600/50 hover:scale-105 text-center"
              >
                Explore Collections
              </Link>
              <Link
                href="#book"
                className="bg-transparent border-2 border-white hover:bg-white text-white hover:text-gray-900 px-8 py-4 rounded-full text-base font-medium tracking-wide transition-all duration-300 text-center"
              >
                Private Consultation
              </Link>
            </div>

            {/* Stats/Features */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20 max-w-2xl">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">15+</div>
                <div className="text-sm text-gray-300 tracking-wide">Years Excellence</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">500+</div>
                <div className="text-sm text-gray-300 tracking-wide">Unique Designs</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">98%</div>
                <div className="text-sm text-gray-300 tracking-wide">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center text-white">
          <span className="text-xs tracking-widest mb-2 uppercase">Scroll</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
