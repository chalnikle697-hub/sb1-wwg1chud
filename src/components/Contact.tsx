import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle,
  Calendar,
  MessageSquare,
  Zap
} from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const services = [
    'Social Media Marketing',
    'Search Engine Optimization',
    'Digital Advertising',
    'Web Development',
    'Brand Strategy',
    'Content Marketing',
    'Analytics & Insights',
    'Full Service Package'
  ];

  const budgetRanges = [
    '$5K - $10K/month',
    '$10K - $25K/month',
    '$25K - $50K/month',
    '$50K - $100K/month',
    '$100K+/month',
    'Project-based'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-24 relative">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-12">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">Message Sent Successfully!</h3>
            <p className="text-gray-400 mb-8">
              Thank you for reaching out. Our team will review your request and get back to you within 24 hours 
              with a customized strategy proposal.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Let's <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ready to transform your digital presence? Get in touch with our experts and 
            discover how we can accelerate your business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 bg-gray-900/30 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors duration-300">
                  <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">Email Us</div>
                    <div className="text-gray-400">hello@social1stmarketing.com</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-gray-900/30 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors duration-300">
                  <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg">
                    <Phone className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">Call Us</div>
                    <div className="text-gray-400">+1 (555) 123-4567</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-gray-900/30 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors duration-300">
                  <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">Visit Us</div>
                    <div className="text-gray-400">
                      123 Digital Street<br />
                      Innovation District<br />
                      San Francisco, CA 94105
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl text-cyan-400 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-purple-500/20 transition-all duration-300 group">
                  <Calendar className="w-4 h-4" />
                  <span>Schedule a Call</span>
                </button>
                
                <button className="w-full flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl text-purple-400 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-300 group">
                  <MessageSquare className="w-4 h-4" />
                  <span>Live Chat</span>
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 p-8">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                <Zap className="w-6 h-6 text-cyan-400 mr-2" />
                Start Your Project
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full p-4 bg-gray-800/50 border rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-300 ${
                      focusedField === 'name' || formData.name
                        ? 'border-cyan-500 focus:ring-cyan-500/20'
                        : 'border-gray-700 focus:border-cyan-500 focus:ring-cyan-500/20'
                    }`}
                    placeholder="Your Name"
                  />
                  <label 
                    htmlFor="name"
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === 'name' || formData.name
                        ? '-top-2 text-sm bg-gray-950 px-2 text-cyan-400'
                        : 'top-4 text-gray-400'
                    }`}
                  >
                    Your Name *
                  </label>
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full p-4 bg-gray-800/50 border rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-300 ${
                      focusedField === 'email' || formData.email
                        ? 'border-cyan-500 focus:ring-cyan-500/20'
                        : 'border-gray-700 focus:border-cyan-500 focus:ring-cyan-500/20'
                    }`}
                    placeholder="Your Email"
                  />
                  <label 
                    htmlFor="email"
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === 'email' || formData.email
                        ? '-top-2 text-sm bg-gray-950 px-2 text-cyan-400'
                        : 'top-4 text-gray-400'
                    }`}
                  >
                    Email Address *
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Company */}
                <div className="relative">
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('company')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full p-4 bg-gray-800/50 border rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-300 ${
                      focusedField === 'company' || formData.company
                        ? 'border-cyan-500 focus:ring-cyan-500/20'
                        : 'border-gray-700 focus:border-cyan-500 focus:ring-cyan-500/20'
                    }`}
                    placeholder="Company Name"
                  />
                  <label 
                    htmlFor="company"
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === 'company' || formData.company
                        ? '-top-2 text-sm bg-gray-950 px-2 text-cyan-400'
                        : 'top-4 text-gray-400'
                    }`}
                  >
                    Company Name
                  </label>
                </div>

                {/* Service */}
                <div className="relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('service')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full p-4 bg-gray-800/50 border rounded-xl text-white focus:outline-none focus:ring-2 transition-all duration-300 ${
                      focusedField === 'service' || formData.service
                        ? 'border-cyan-500 focus:ring-cyan-500/20'
                        : 'border-gray-700 focus:border-cyan-500 focus:ring-cyan-500/20'
                    }`}
                  >
                    <option value="">Select a Service</option>
                    {services.map((service) => (
                      <option key={service} value={service} className="bg-gray-800">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Budget */}
              <div className="mb-6">
                <label className="block text-gray-400 mb-3">Project Budget</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {budgetRanges.map((budget) => (
                    <label key={budget} className="relative cursor-pointer">
                      <input
                        type="radio"
                        name="budget"
                        value={budget}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div className={`p-3 text-center rounded-xl border transition-all duration-300 ${
                        formData.budget === budget
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                          : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                      }`}>
                        <span className="text-sm font-medium">{budget}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="relative mb-8">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  className={`w-full p-4 bg-gray-800/50 border rounded-xl text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-300 resize-none ${
                    focusedField === 'message' || formData.message
                      ? 'border-cyan-500 focus:ring-cyan-500/20'
                      : 'border-gray-700 focus:border-cyan-500 focus:ring-cyan-500/20'
                  }`}
                  placeholder="Tell us about your project..."
                />
                <label 
                  htmlFor="message"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === 'message' || formData.message
                      ? '-top-2 text-sm bg-gray-950 px-2 text-cyan-400'
                      : 'top-4 text-gray-400'
                  }`}
                >
                  Tell us about your project...
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full p-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center justify-center">
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              <p className="text-gray-500 text-sm text-center mt-4">
                We'll get back to you within 24 hours with a customized strategy proposal.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;