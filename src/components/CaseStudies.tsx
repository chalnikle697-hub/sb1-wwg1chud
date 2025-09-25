import React, { useState } from 'react';
import { ExternalLink, TrendingUp, Users, DollarSign, ArrowRight } from 'lucide-react';

const CaseStudies: React.FC = () => {
  const [activeCase, setActiveCase] = useState<number | null>(null);

  const caseStudies = [
    {
      title: "E-commerce Fashion Brand",
      category: "Social Media & Ads",
      description: "Transformed a struggling fashion startup into a 7-figure business through strategic social media marketing and precision advertising.",
      image: "https://images.pexels.com/photos/934063/pexels-photo-934063.jpeg?auto=compress&cs=tinysrgb&w=800",
      metrics: [
        { icon: TrendingUp, label: "Revenue Growth", value: "+420%" },
        { icon: Users, label: "Followers", value: "+180K" },
        { icon: DollarSign, label: "ROAS", value: "8.2x" }
      ],
      tags: ["Social Media", "Paid Ads", "Influencer Marketing"],
      duration: "12 months"
    },
    {
      title: "SaaS Platform Launch",
      category: "SEO & Content",
      description: "Launched a B2B SaaS platform from zero to market leader through comprehensive SEO strategy and thought leadership content.",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
      metrics: [
        { icon: TrendingUp, label: "Organic Traffic", value: "+650%" },
        { icon: Users, label: "Qualified Leads", value: "+340%" },
        { icon: DollarSign, label: "Lead Value", value: "$2.3M" }
      ],
      tags: ["SEO", "Content Marketing", "Lead Generation"],
      duration: "18 months"
    },
    {
      title: "Local Restaurant Chain",
      category: "Local Marketing",
      description: "Revitalized a declining restaurant chain through local SEO, social media engagement, and community-focused campaigns.",
      image: "https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800",
      metrics: [
        { icon: TrendingUp, label: "Store Visits", value: "+280%" },
        { icon: Users, label: "App Downloads", value: "+120K" },
        { icon: DollarSign, label: "Revenue", value: "+195%" }
      ],
      tags: ["Local SEO", "Social Media", "App Marketing"],
      duration: "8 months"
    }
  ];

  return (
    <section id="portfolio" className="py-24 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 -left-20 w-72 h-72 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 -right-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Success <span className="bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent">Stories</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Real results from real clients. Discover how we've transformed businesses across industries 
            with data-driven strategies and creative excellence.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div 
              key={study.title}
              className="group relative bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden transition-all duration-500 hover:border-green-500/50 hover:shadow-2xl hover:shadow-green-500/20 cursor-pointer"
              onMouseEnter={() => setActiveCase(index)}
              onMouseLeave={() => setActiveCase(null)}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={study.image} 
                  alt={study.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium backdrop-blur-sm">
                    {study.category}
                  </span>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-gray-900/80 text-gray-300 rounded-full text-sm backdrop-blur-sm">
                    {study.duration}
                  </span>
                </div>

                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-green-500/10 to-purple-500/10 transition-opacity duration-300 ${
                  activeCase === index ? 'opacity-100' : 'opacity-0'
                }`}></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                  {study.title}
                </h3>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {study.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {study.metrics.map((metric, metricIndex) => (
                    <div key={metric.label} className="text-center">
                      <metric.icon className="w-5 h-5 text-green-400 mx-auto mb-1" />
                      <div className="text-lg font-bold text-white">{metric.value}</div>
                      <div className="text-xs text-gray-400">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, tagIndex) => (
                    <span 
                      key={tag}
                      className="px-2 py-1 bg-gray-800 text-gray-300 rounded-md text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button className={`flex items-center text-green-400 hover:text-green-300 transition-all duration-300 group/btn ${
                  activeCase === index ? 'opacity-100 translate-y-0' : 'opacity-70 translate-y-2'
                }`}>
                  View Full Case Study
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  <ExternalLink className="ml-1 w-3 h-3" />
                </button>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-8 text-lg">
            Ready to become our next success story?
          </p>
          <button className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-600 rounded-full text-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/25 hover:scale-105">
            <span className="relative z-10 flex items-center">
              Start Your Success Story
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;