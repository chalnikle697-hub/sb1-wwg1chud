import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      name: "Jennifer Martinez",
      role: "CEO, TechFlow Solutions",
      company: "B2B SaaS Platform",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      quote: "Social 1st Marketing transformed our entire digital presence. Their strategic approach to SEO and content marketing generated over $2M in qualified leads within 18 months. The team's expertise and dedication are unmatched.",
      results: "650% increase in organic traffic"
    },
    {
      name: "Michael Chen",
      role: "Founder, StyleHub",
      company: "E-commerce Fashion",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      quote: "Working with Social 1st was a game-changer for our fashion brand. Their social media campaigns and influencer partnerships drove incredible growth. We went from startup to 7-figure business in just one year.",
      results: "420% revenue growth"
    },
    {
      name: "Sarah Thompson",
      role: "Marketing Director, FreshBites",
      company: "Restaurant Chain",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      quote: "The local SEO and social media strategies implemented by Social 1st brought our restaurant chain back to life. Store visits increased by 280%, and our app downloads skyrocketed. Outstanding results!",
      results: "280% increase in store visits"
    },
    {
      name: "David Park",
      role: "Co-founder, GreenTech Innovations",
      company: "Clean Energy Startup",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300",
      rating: 5,
      quote: "Their innovative approach to digital marketing and brand positioning helped us secure Series A funding. The content strategy and thought leadership campaigns established us as industry experts.",
      results: "$5M Series A raised"
    }
  ];

  const brands = [
    "TechFlow Solutions",
    "StyleHub Fashion",
    "FreshBites Restaurant",
    "GreenTech Innovations",
    "HealthFirst Wellness",
    "EduSmart Learning",
    "FinanceFlow",
    "MediaMax Studios"
  ];

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [isAnimating]);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/6 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Client <span className="bg-gradient-to-r from-purple-400 to-cyan-500 bg-clip-text text-transparent">Success</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Don't just take our word for it. Hear from the businesses we've helped transform.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="relative bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 md:p-12 overflow-hidden">
            {/* Quote Icon */}
            <Quote className="absolute top-6 left-6 w-12 h-12 text-purple-500/20" />
            
            {/* Testimonial Content */}
            <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-gray-200 text-center leading-relaxed mb-8 font-light">
                "{testimonials[currentTestimonial].quote}"
              </blockquote>

              {/* Results Badge */}
              <div className="text-center mb-8">
                <span className="inline-block px-6 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-full text-purple-400 font-semibold">
                  {testimonials[currentTestimonial].results}
                </span>
              </div>

              {/* Author Info */}
              <div className="flex items-center justify-center">
                <img 
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-purple-500/30"
                />
                <div className="text-center">
                  <div className="text-white font-semibold text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-purple-400 font-medium">
                    {testimonials[currentTestimonial].role}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonials[currentTestimonial].company}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-full transition-all duration-300 group"
              disabled={isAnimating}
            >
              <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
            </button>
            
            <button 
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-full transition-all duration-300 group"
              disabled={isAnimating}
            >
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
            </button>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 pointer-events-none"></div>
          </div>

          {/* Testimonial Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true);
                    setCurrentTestimonial(index);
                    setTimeout(() => setIsAnimating(false), 500);
                  }
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-purple-500 w-8' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Brand Logos Carousel */}
        <div className="relative">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Trusted by Industry Leaders
          </h3>
          <div className="overflow-hidden">
            <div className="flex animate-scroll space-x-16">
              {[...brands, ...brands].map((brand, index) => (
                <div 
                  key={`${brand}-${index}`}
                  className="flex-shrink-0 text-gray-400 font-semibold text-lg hover:text-purple-400 transition-colors duration-300 cursor-pointer whitespace-nowrap"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;