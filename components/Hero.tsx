
import React from 'react';
import { AppView } from '../types';

interface HeroProps {
  setView: (view: AppView) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-blue-50 to-white">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-12 text-center lg:text-left mb-12 lg:mb-0">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold mb-6 border border-blue-100">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
              Trusted by 5,000+ businesses
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-blue-900 leading-tight mb-8">
              Accounting <span className="text-blue-600">Simplified</span> for Future-Focused Teams.
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Focus on growing your business while we handle your bookkeeping, payroll, and taxes with modern automated tools and dedicated experts.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => setView(AppView.REGISTER)}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 text-lg"
              >
                Get Started Free
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-blue-900 border-2 border-blue-100 font-bold rounded-2xl hover:bg-blue-50 transition-all text-lg flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Watch Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <img src="https://picsum.photos/id/1/60/30" alt="Partner 1" className="h-6" />
              <img src="https://picsum.photos/id/2/60/30" alt="Partner 2" className="h-6" />
              <img src="https://picsum.photos/id/3/60/30" alt="Partner 3" className="h-6" />
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 bg-white p-2 rounded-3xl shadow-2xl shadow-blue-100 border border-blue-50 overflow-hidden transform lg:rotate-2 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" 
                alt="Dashboard Preview" 
                className="rounded-2xl"
              />
              
              {/* Floating Dashboard Elements */}
              <div className="absolute top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:block animate-bounce">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-medium">Monthly Revenue</div>
                    <div className="text-lg font-bold text-gray-900">$42,500.00</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/5 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
