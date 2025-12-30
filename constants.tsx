
import React from 'react';

export const COLORS = {
  primary: '#2563eb', // Blue 600
  secondary: '#4f46e5', // Indigo 600
  success: '#10b981', // Emerald 500
  danger: '#ef4444', // Red 500
  warning: '#f59e0b', // Amber 500
};

export const SERVICES = [
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    description: 'Accurate and timely recording of all your financial transactions.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 'payroll',
    title: 'Payroll',
    description: 'Hassle-free payroll processing and compliance management.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    id: 'tax-filing',
    title: 'Tax Filing',
    description: 'Strategic tax planning and filing for businesses and freelancers.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'financial-reporting',
    title: 'Financial Reporting',
    description: 'Deep insights into your cash flow, profit & loss, and balance sheets.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  }
];

export const MOCK_TRANSACTIONS = [
  { id: '1', date: '2023-11-01', description: 'Stripe Payout', category: 'Income', amount: 4500.00, status: 'Completed' },
  { id: '2', date: '2023-11-02', description: 'AWS Hosting', category: 'Expense', amount: 150.25, status: 'Completed' },
  { id: '3', date: '2023-11-03', description: 'Office Rent', category: 'Expense', amount: 2000.00, status: 'Completed' },
  { id: '4', date: '2023-11-05', description: 'Consulting Fee', category: 'Income', amount: 1200.00, status: 'Pending' },
  { id: '5', date: '2023-11-10', description: 'Adobe Creative Cloud', category: 'Expense', amount: 52.99, status: 'Completed' },
];

export const MOCK_INVOICES = [
  { id: 'INV-001', clientName: 'Acme Corp', amount: 3200.00, dueDate: '2023-12-15', status: 'Paid' },
  { id: 'INV-002', clientName: 'Globex Inc', amount: 1500.00, dueDate: '2023-12-20', status: 'Unpaid' },
  { id: 'INV-003', clientName: 'Soylent Corp', amount: 450.00, dueDate: '2023-11-30', status: 'Overdue' },
];

export const PRICING_PLANS = [
  {
    name: 'Starter',
    price: 49,
    description: 'Best for solo entrepreneurs and freelancers.',
    features: ['Up to 50 transactions/mo', 'Quarterly financial reports', 'Email support', 'Automated tax reminders'],
    popular: false
  },
  {
    name: 'Professional',
    price: 149,
    description: 'Perfect for growing small businesses.',
    features: ['Unlimited transactions', 'Monthly financial reports', 'Priority 24/7 support', 'Payroll management (up to 5 staff)', 'Stripe/PayPal integration'],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 399,
    description: 'Complete solution for established companies.',
    features: ['Dedicated bookkeeper', 'Real-time financial dashboard', 'Custom tax strategy', 'Full payroll management', 'Multi-entity support'],
    popular: false
  }
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'CEO at DesignFlow',
    content: 'LedgerPro transformed our chaotic spreadsheets into a clear financial roadmap. The AI insights are scary accurate!',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Marcus Thorne',
    role: 'Founder of GreenBite',
    content: 'The client portal is so intuitive. I can check my P&L while waiting for coffee. Best accounting decision we made.',
    avatar: 'https://i.pravatar.cc/150?u=marcus'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Freelance Illustrator',
    content: 'Finally, a platform that doesn\'t overcomplicate things for freelancers. Tax season was actually painless this year.',
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: '5 Common Tax Deductions for Remote Workers',
    category: 'Tax Tips',
    date: 'Oct 12, 2023',
    excerpt: 'Working from home offers unique opportunities to save on your annual tax bill if you know where to look...',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 2,
    title: 'Understanding Your Cash Flow Statement',
    category: 'Education',
    date: 'Oct 15, 2023',
    excerpt: 'Cash flow is the lifeblood of any business. Here is how to read and interpret your monthly statements effectively...',
    image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=400'
  }
];
