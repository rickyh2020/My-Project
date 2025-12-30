
import React, { useState } from 'react';
import { PRICING_PLANS } from '../../constants';

const Pricing: React.FC = () => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto text-lg">
            Choose the plan that fits your current business stage. No hidden fees, ever.
          </p>
          
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm font-semibold ${billingPeriod === 'monthly' ? 'text-blue-600' : 'text-gray-500'}`}>Monthly</span>
            <button 
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="w-14 h-8 bg-blue-100 rounded-full p-1 relative transition-colors duration-300"
            >
              <div className={`w-6 h-6 bg-blue-600 rounded-full absolute top-1 transition-all duration-300 ${billingPeriod === 'yearly' ? 'left-7' : 'left-1'}`}></div>
            </button>
            <span className={`text-sm font-semibold ${billingPeriod === 'yearly' ? 'text-blue-600' : 'text-gray-500'}`}>
              Yearly <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full ml-1">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, i) => (
            <div key={i} className={`relative p-8 rounded-3xl border-2 transition-all duration-300 flex flex-col ${
              plan.popular ? 'border-blue-600 shadow-2xl shadow-blue-100' : 'border-gray-100 hover:border-blue-200'
            }`}>
              {plan.popular && (
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-500 text-sm mb-6">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-5xl font-extrabold text-blue-900">
                  ${billingPeriod === 'yearly' ? Math.floor(plan.price * 0.8) : plan.price}
                </span>
                <span className="text-gray-500 ml-2">/ month</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-600">
                    <svg className="w-5 h-5 text-blue-500 mr-3 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
                plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-200' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
              }`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
