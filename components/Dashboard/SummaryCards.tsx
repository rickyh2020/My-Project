
import React from 'react';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpenses: number;
  pendingInvoices: number;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ totalIncome, totalExpenses, pendingInvoices }) => {
  const cards = [
    {
      title: 'Total Revenue',
      value: `$${totalIncome.toLocaleString()}`,
      change: '+12.5%',
      isPositive: true,
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bg: 'bg-blue-50'
    },
    {
      title: 'Total Expenses',
      value: `$${totalExpenses.toLocaleString()}`,
      change: '+4.2%',
      isPositive: false,
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bg: 'bg-red-50'
    },
    {
      title: 'Net Profit',
      value: `$${(totalIncome - totalExpenses).toLocaleString()}`,
      change: '+18.3%',
      isPositive: true,
      icon: (
        <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      bg: 'bg-emerald-50'
    },
    {
      title: 'Pending Invoices',
      value: pendingInvoices.toString(),
      change: 'Due soon',
      isPositive: null,
      icon: (
        <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      bg: 'bg-amber-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
            <h3 className="text-2xl font-bold text-gray-900">{card.value}</h3>
            {card.isPositive !== null && (
              <p className={`text-xs font-semibold mt-2 flex items-center ${card.isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                {card.isPositive ? (
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
                {card.change} <span className="text-gray-400 font-normal ml-1">from last month</span>
              </p>
            )}
            {card.isPositive === null && (
              <p className="text-xs font-medium text-amber-600 mt-2">{card.change}</p>
            )}
          </div>
          <div className={`${card.bg} p-3 rounded-xl`}>
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
