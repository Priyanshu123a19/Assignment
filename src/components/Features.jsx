import React from 'react';
import { Mic, FileText, Brain, Target, Sparkles, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Mic,
      title: 'AI Speaking Coach',
      description: 'Revolutionary AI tutor provides real-time feedback on pronunciation, fluency, and vocabulary with human-like conversation practice.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
      delay: '0ms'
    },
    {
      icon: FileText,
      title: 'Smart Mock Tests',
      description: 'Adaptive practice tests that mirror real IELTS format with instant scoring and detailed performance analytics powered by AI.',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50',
      delay: '100ms'
    },
    {
      icon: Brain,
      title: 'Predictive Analytics',
      description: 'Advanced machine learning algorithms predict your exact band score with 95% accuracy based on practice performance.',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'from-purple-50 to-violet-50',
      delay: '200ms'
    },
    {
      icon: Target,
      title: 'Personalized Roadmap',
      description: 'AI-crafted study plans that adapt to your learning style, pace, and target score for maximum efficiency and results.',
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-50 to-red-50',
      delay: '300ms'
    },
  ];

  return (
    <section id="features" className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-6 py-3 mb-6">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Why Choose IELTSPro?</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="block">Revolutionary</span>
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Learning Experience
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the future of IELTS preparation with our cutting-edge AI technology 
            and proven teaching methodologies that guarantee results.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
              style={{ animationDelay: feature.delay }}
            >
              {/* Card Background with Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} rounded-3xl transform group-hover:scale-105 transition-all duration-500 opacity-50 group-hover:opacity-100`}></div>
              
              {/* Main Card */}
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20 h-full">
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <feature.icon className="h-10 w-10 text-white" />
                  </div>
                  
                  {/* Floating Sparkle */}
                  <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Zap className="h-6 w-6 text-yellow-400 animate-pulse" />
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6 text-base">
                  {feature.description}
                </p>

                {/* Learn More Button */}
                <button className={`inline-flex items-center text-transparent bg-gradient-to-r ${feature.color} bg-clip-text font-semibold hover:scale-105 transition-transform duration-200 group/btn`}>
                  Explore Feature
                  <svg className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
              Experience All Features
            </button>
            <span className="text-gray-500">or</span>
            <button className="text-blue-600 hover:text-purple-600 font-semibold text-lg transition-colors duration-300 underline decoration-2 underline-offset-4">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;