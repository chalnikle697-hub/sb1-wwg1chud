import React from 'react';
import { 
  MapPin, 
  Trophy, 
  Target,
  Heart,
  Mail,
  Phone,
  MessageSquare,
  ArrowRight
} from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Social 1st</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Get to know the person behind your digital marketing success
          </p>
        </div>

        {/* Who is the Owner Section */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Owner Photo */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-8">
                <div className="aspect-square rounded-xl overflow-hidden border border-gray-700">
                  <img 
                    src="/samuel-todd-social-1st-marketing.webp" 
                    alt="Samuel Todd - Owner of Social 1st Marketing"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-cyan-500/20 rounded-full blur-xl"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-purple-500/20 rounded-full blur-xl"></div>
              </div>
            </div>

            {/* Owner Content */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center">
                <Trophy className="w-8 h-8 text-cyan-400 mr-3" />
                Who is the Owner?
              </h3>
              
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p className="text-lg">
                  Meet <span className="text-cyan-400 font-semibold">Samuel Todd</span>, the proud owner of Social 1st Marketing, 
                  based in <span className="text-purple-400 font-medium">Appleton, Wisconsin</span>. Samuel brings a unique blend 
                  of competitive spirit and genuine care for local businesses to everything he does.
                </p>

                <p>
                  From childhood, Samuel developed his competitive edge through sports, academics, and various hobbies. 
                  This drive for excellence naturally led him to pursue hands-on marketing experience through apprenticeships, 
                  internships, and assistant roles where he learned the ins and outs of what really works in digital marketing.
                </p>

                <p>
                  What sets Samuel apart is his genuine passion for helping local businesses grow. He understands that every 
                  business has unique value to offer, and his mission is to showcase that value on Google and connect businesses 
                  with the right audience who will appreciate what they bring to the community.
                </p>

                <p>
                  Samuel believes that successful marketing isn't just about numbers and metrics—it's about building authentic 
                  connections between businesses and the customers they're meant to serve.
                </p>
              </div>

              {/* Key Highlights */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center p-4 bg-gray-900/30 rounded-xl border border-gray-800">
                  <MapPin className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">Based in Appleton, WI</span>
                </div>
                <div className="flex items-center p-4 bg-gray-900/30 rounded-xl border border-gray-800">
                  <Trophy className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">Competitive Spirit</span>
                </div>
                <div className="flex items-center p-4 bg-gray-900/30 rounded-xl border border-gray-800">
                  <Target className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">Hands-on Experience</span>
                </div>
                <div className="flex items-center p-4 bg-gray-900/30 rounded-xl border border-gray-800">
                  <Heart className="w-5 h-5 text-red-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">Local Business Advocate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Us Section */}
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-cyan-400 mr-3" />
              Contact Us
            </h3>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Interested in working together? Fill out some info and we will be in touch shortly. 
              We can't wait to hear from you!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center p-4 bg-gray-800/30 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-colors duration-300">
                <div className="p-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg mr-4">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-white font-semibold">Email Samuel</div>
                  <div className="text-gray-400">hello@social1stmarketing.com</div>
                </div>
              </div>

              <div className="flex items-center p-4 bg-gray-800/30 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-colors duration-300">
                <div className="p-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg mr-4">
                  <Phone className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-white font-semibold">Call or Text</div>
                  <div className="text-gray-400">+1 (555) 123-4567</div>
                </div>
              </div>

              <div className="flex items-center p-4 bg-gray-800/30 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-colors duration-300">
                <div className="p-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg mr-4">
                  <MapPin className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-white font-semibold">Serving</div>
                  <div className="text-gray-400">Appleton, WI & Surrounding Areas</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4">
              <button className="group w-full p-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 hover:scale-105">
                <span className="relative z-10 flex items-center justify-center">
                  Get Your Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>

              <button className="group w-full p-4 border-2 border-gray-700 rounded-xl text-lg font-semibold text-white hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/25">
                <span className="flex items-center justify-center">
                  Schedule a Call
                  <Phone className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                </span>
              </button>

              <div className="text-center pt-4">
                <p className="text-gray-400 text-sm">
                  Response time: Usually within 24 hours
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Message */}
          <div className="mt-12 text-center p-6 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl border border-cyan-500/20">
            <p className="text-gray-300 leading-relaxed">
              <span className="text-cyan-400 font-semibold">Ready to grow your business?</span> Samuel is here to help you 
              showcase your value on Google and connect with customers who need exactly what you offer. 
              Let's work together to make your business the go-to choice in your community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;