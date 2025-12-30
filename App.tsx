
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Testimonials from './components/Landing/Testimonials';
import Pricing from './components/Landing/Pricing';
import BlogPreview from './components/Landing/BlogPreview';
import ContactForm from './components/Landing/ContactForm';
import { SERVICES } from './constants';
import { AppView, UserRole } from './types';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';

const App: React.FC = () => {
  const [currentView, setView] = useState<AppView>(AppView.LANDING);
  const [userRole, setUserRole] = useState<UserRole | null>(null);

  // Added scrollToSection to fix "Cannot find name scrollToSection" errors and handle footer navigation
  const scrollToSection = (id: string) => {
    if (currentView !== AppView.LANDING) {
      setView(AppView.LANDING);
      // Brief delay to allow the landing page to mount before scrolling
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setView(role === UserRole.ADMIN ? AppView.ADMIN_DASHBOARD : AppView.CLIENT_DASHBOARD);
  };

  const handleLogout = () => {
    setUserRole(null);
    setView(AppView.LANDING);
  };

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>, role: UserRole) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // We send to Formspree first as requested, then perform SPA login
    try {
      await fetch("https://formspree.io/f/xgoejlvj", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
    } catch (err) {
      console.error("Formspree submission error", err);
    }
    
    handleLogin(role);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.LANDING:
        return (
          <>
            <Hero setView={setView} />
            
            {/* Services Section */}
            <section className="py-24 bg-white" id="services">
              <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-blue-900 mb-4">Complete Accounting Coverage</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                    Everything you need to manage your business finances efficiently, from daily entry to complex tax audits.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {SERVICES.map((service) => (
                    <div key={service.id} className="p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all group">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                      <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                      <a href="#" className="text-blue-600 font-bold flex items-center group-hover:translate-x-1 transition-transform">
                        Learn more 
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* About Section */}
            <section className="py-24 bg-blue-50/50" id="about">
              <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                  <div className="lg:w-1/2">
                    <img 
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
                      alt="Our Team" 
                      className="rounded-3xl shadow-2xl"
                    />
                  </div>
                  <div className="lg:w-1/2">
                    <h2 className="text-4xl font-bold text-blue-900 mb-6">Expert Accounting with a Personal Touch</h2>
                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                      At LedgerPro, we believe that behind every successful business is a solid financial foundation. Founded in 2015, we've helped over 5,000 businesses navigate the complexities of accounting, taxes, and financial planning.
                    </p>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                      Our platform combines cutting-edge AI insights with the expertise of seasoned CPAs to give you the most accurate and actionable financial data available.
                    </p>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="p-4 bg-white rounded-2xl border border-blue-100">
                        <div className="text-3xl font-bold text-blue-600 mb-1">98%</div>
                        <div className="text-sm font-medium text-gray-500">Client Retention</div>
                      </div>
                      <div className="p-4 bg-white rounded-2xl border border-blue-100">
                        <div className="text-3xl font-bold text-blue-600 mb-1">24/7</div>
                        <div className="text-sm font-medium text-gray-500">Expert Support</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <Testimonials />
            <Pricing />
            <BlogPreview />
            <ContactForm />

            {/* CTA Section */}
            <section className="py-24 bg-blue-600">
              <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold text-white mb-8">Ready to streamline your finances?</h2>
                <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <button 
                    onClick={() => setView(AppView.REGISTER)}
                    className="px-10 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-xl text-lg"
                  >
                    Start Free Trial
                  </button>
                  <button 
                    onClick={() => handleLogin(UserRole.ADMIN)} 
                    className="px-10 py-4 bg-blue-700 text-white font-bold rounded-2xl border border-blue-500 hover:bg-blue-800 transition-all text-lg"
                  >
                    Internal Admin Login
                  </button>
                </div>
              </div>
            </section>
          </>
        );

      case AppView.CLIENT_DASHBOARD:
        return <ClientDashboard />;

      case AppView.ADMIN_DASHBOARD:
        return <AdminDashboard />;

      case AppView.LOGIN:
        return (
          <div className="min-h-screen flex items-center justify-center bg-blue-50 px-6 py-20">
            <div className="bg-white p-10 rounded-3xl shadow-2xl border border-blue-100 w-full max-w-md">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-blue-900">Welcome Back</h2>
                <p className="text-gray-500 mt-2">Sign in to access your financial dashboard</p>
              </div>
              <form onSubmit={(e) => onFormSubmit(e, UserRole.CLIENT)} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input required name="email" type="email" placeholder="john@company.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                  <input required name="password" type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg"
                >
                  Sign In
                </button>
                <div className="text-center pt-4">
                  <span className="text-gray-500 text-sm">Don't have an account? </span>
                  <button type="button" onClick={() => setView(AppView.REGISTER)} className="text-blue-600 font-bold text-sm hover:underline">Create one</button>
                </div>
              </form>
            </div>
          </div>
        );

      case AppView.REGISTER:
        return (
          <div className="min-h-screen flex items-center justify-center bg-blue-50 px-6 py-20">
            <div className="bg-white p-10 rounded-3xl shadow-2xl border border-blue-100 w-full max-w-md">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-blue-900">Create Account</h2>
                <p className="text-gray-500 mt-2">Get started with professional bookkeeping</p>
              </div>
              <form onSubmit={(e) => onFormSubmit(e, UserRole.CLIENT)} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                    <input required name="firstName" type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                    <input required name="lastName" type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                  <input required name="company" type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input required name="email" type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg"
                >
                  Create Free Account
                </button>
                <div className="text-center pt-4">
                  <span className="text-gray-500 text-sm">Already registered? </span>
                  <button type="button" onClick={() => setView(AppView.LOGIN)} className="text-blue-600 font-bold text-sm hover:underline">Sign In</button>
                </div>
              </form>
            </div>
          </div>
        );

      default:
        return <Hero setView={setView} />;
    }
  };

  return (
    <div className="antialiased min-h-screen">
      <Header currentView={currentView} setView={setView} userRole={userRole} />
      
      {renderView()}

      {/* Shared Footer */}
      <footer className="bg-gray-900 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="bg-blue-600 p-2 rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold text-white">LedgerPro</span>
              </div>
              <p className="text-gray-400 mb-8 max-w-sm">
                Empowering small businesses with expert financial management tools and dedicated accounting professionals.
              </p>
              <div className="flex space-x-4">
                {[1,2,3,4].map(i => (
                  <a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
                    <span className="sr-only">Social Link {i}</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>
                  </a>
                ))}
              </div>
              <button 
                onClick={handleLogout}
                className="mt-8 text-gray-500 text-xs hover:text-white transition-colors flex items-center"
              >
                Logout from System
              </button>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-gray-400">
                <li><button onClick={() => scrollToSection('services')} className="hover:text-blue-500 transition-colors">Bookkeeping</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-blue-500 transition-colors">Payroll Processing</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-blue-500 transition-colors">Tax Advisory</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-blue-500 transition-colors">Financial Reports</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-gray-400">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-blue-500 transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('blog')} className="hover:text-blue-500 transition-colors">Our Blog</button></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-gray-400">
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-blue-500 transition-colors">Contact Support</button></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">Service Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © 2023 LedgerPro Inc. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <span className="flex items-center text-gray-500 text-sm">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                SSL Secured Payment
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
