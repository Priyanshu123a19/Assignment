import React from 'react';
import { Star, Quote, Award, TrendingUp } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'Toronto, Canada',
      score: '8.5',
      previousScore: '6.0',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'IELTSPro completely transformed my preparation journey! The AI speaking coach felt like having a personal tutor available 24/7. The feedback was incredibly detailed and helped me improve my pronunciation dramatically.',
      rating: 5,
      timeframe: '3 months',
      highlight: 'Speaking improved from 5.5 to 8.0'
    },
    {
      name: 'Ahmed Hassan',
      location: 'Dubai, UAE',
      score: '7.5',
      previousScore: '6.0',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'The personalized learning path was a game-changer. The AI analyzed my weaknesses and created a perfect study plan. I achieved my target score faster than I ever imagined possible!',
      rating: 5,
      timeframe: '2 months',
      highlight: 'Achieved target in record time'
    },
    {
      name: 'Maria Rodriguez',
      location: 'Madrid, Spain',
      score: '8.0',
      previousScore: '6.5',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'The predictive analytics were spot-on! The platform predicted my exact band score, and the mock tests were incredibly realistic. I felt completely prepared and confident on exam day.',
      rating: 5,
      timeframe: '4 months',
      highlight: '95% score prediction accuracy'
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 mb-6 shadow-lg">
            <Award className="h-5 w-5 text-yellow-500" />
            <span className="text-gray-700 font-semibold">Success Stories</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="block">Real Students,</span>
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Real Results
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join thousands of successful students who transformed their IELTS scores and achieved their dreams with IELTSPro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              
              <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20 h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
                      <Quote className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full px-3 py-1">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-xs font-semibold text-green-700">
                      {testimonial.previousScore} → {testimonial.score}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed italic text-base">
                  "{testimonial.text}"
                </p>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 mb-6 border border-blue-100">
                  <p className="text-sm font-semibold text-blue-700 text-center">
                    ✨ {testimonial.highlight}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover ring-4 ring-white shadow-lg"
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Award className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                      <p className="text-xs text-blue-600 font-medium">{testimonial.timeframe} journey</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-2xl font-bold text-lg shadow-lg">
                      {testimonial.score}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Band Score</p>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-gray-600 mb-6 text-lg">
              Join over 5,000 students who achieved their target IELTS scores with our AI-powered platform
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl">
                Start Your Journey
              </button>
              <div className="flex items-center space-x-2 text-gray-600">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="font-medium">Free trial • No credit card required</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;