import React, { useState } from 'react';
import { 
  Megaphone, 
  Search, 
  Smartphone, 
  BarChart3, 
  Palette, 
  Globe,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Services: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const services = [
    {
      icon: Search,
      title: "Google Business Profile Management",
      description: "We manage and optimize your Google Business Profile to help your business appear more often—and more prominently—on both Google Search and Maps.",
      features: ["Ongoing Google Business Profile optimization", "Boost rankings in Search and Maps", "Keep business info, photos, and links up to date", "Build trust with complete, consistent listings"],
      color: "from-blue-500 to-cyan-500",
      price: "$500/month"
    },
    {
      icon: BarChart3,
      title: "Google Ads Management",
      description: "We'll create and manage targeted Google Ads campaigns tailored to your business goals with strategic keyword planning and compelling ad copy.",
      features: ["Campaign setup & keyword strategy", "Ad copywriting tailored to your audience", "Ongoing performance monitoring & optimization", "Lead-focused strategy with ROI in mind"],
      color: "from-green-500 to-emerald-500",
      price: "$500-$2000/Month"
    },
    {
      icon: Globe,
      title: "Complete Google Setup",
      description: "The all-in-one setup to optimize your Google presence from top to bottom. We'll fine-tune your Google My Business profile and launch your Google Local Services Account.",
      features: ["Optimize Google My Business with accurate info", "Set up Google Local Services Ads", "Activate Google Guarantee badge", "Enable pay-per-lead advertising with targeting"],
      color: "from-purple-500 to-violet-500",
      price: "$800 (One-Time Setup)"
    },
    {
      icon: Megaphone,
      title: "Social Media Content Creation",
      description: "Build stronger connections with potential clients through consistent, engaging content. Share specials, promotions, and behind-the-scenes video reels.",
      features: ["Share posts featuring promotions & offers", "Create behind-the-scenes video reels", "Strengthen brand personality & visibility", "Build trust & loyalty with customers"],
      color: "from-pink-500 to-rose-500",
      price: "$500-$2000/Month"
    },
    {
      icon: Smartphone,
      title: "Local Services Ads Monitoring",
      description: "Maximize your ad performance with ongoing monitoring and troubleshooting. We'll ensure your Local Services Ads run smoothly and optimize for the best ROI.",
      features: ["Ensure smooth ad delivery & performance", "Monitor missed calls & troubleshoot issues", "Keep payment systems running correctly", "Maintain Google My Business updates & accuracy"],
      color: "from-orange-500 to-red-500",
      price: "$500/Month"
    },
    {
      icon: Search,
      title: "Google Account Audit",
      description: "Not sure why your Google My Business or Local Services Ads aren't delivering results? We'll take a deep dive into your accounts and uncover what's holding you back.",
      features: ["In-depth review of your current setup", "Insights into missed opportunities & mistakes", "Strategic recommendations to boost visibility", "Get clarity on what's working and what's not"],
      color: "from-indigo-500 to-blue-500",
      price: "Free - $400"
    }
  ];

  return (
    <section id="services" className="py-24 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Struggling to get found online? I help local businesses and independents rank higher, attract customers, and convert leads with the help of Google.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative p-8 bg-gray-900/50 backdrop-blur-xl rounded-2xl border transition-all duration-500 cursor-pointer ${
                activeCard === index 
                  ? 'border-cyan-500 shadow-2xl shadow-cyan-500/20 scale-105' 
                  : 'border-gray-800 hover:border-gray-700'
              }`}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Icon */}
              <div className={`relative mb-6 p-4 rounded-2xl bg-gradient-to-br ${service.color} bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-300 inline-flex`}>
                <service.icon className={`w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300`} />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 rounded-2xl blur-xl group-hover:opacity-30 transition-opacity duration-300`}></div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                {service.title}
              </h3>
              
              {/* Price */}
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-full text-cyan-400 font-semibold text-sm">
                  {service.price}
                </span>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className={`space-y-2 transition-all duration-300 ${
                activeCard === index ? 'opacity-100 max-h-48' : 'opacity-70 max-h-32 overflow-hidden'
              }`}>
                {service.features.map((feature, featureIndex) => (
                  <div 
                    key={feature}
                    className="flex items-center text-sm text-gray-300"
                    style={{ animationDelay: `${featureIndex * 100}ms` }}
                  >
                    <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className={`mt-6 transition-all duration-300 ${
                activeCard === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <button className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors duration-300 group/btn">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 hover:scale-105">
            <span className="relative z-10 flex items-center">
              Get Custom Strategy
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;