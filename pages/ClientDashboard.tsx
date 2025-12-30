
import React, { useState } from 'react';
import SummaryCards from '../components/Dashboard/SummaryCards';
import { CashFlowChart, ExpenseBreakdown } from '../components/Dashboard/Charts';
import { MOCK_TRANSACTIONS, MOCK_INVOICES } from '../constants';
import { analyzeFinancialData } from '../services/geminiService';

const ClientDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices' | 'reports'>('overview');
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showPackageForm, setShowPackageForm] = useState(false);

  const handleAiAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await analyzeFinancialData(MOCK_TRANSACTIONS);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <main className="flex-1 p-6 md:p-8 pt-24 max-w-7xl mx-auto w-full">
        {/* Tab Navigation */}
        <div className="flex items-center space-x-1 mb-10 bg-white p-1.5 rounded-2xl border border-gray-100 w-fit shadow-sm">
          {(['overview', 'invoices', 'reports'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all capitalize ${
                activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dynamic Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 capitalize">{activeTab} Hub</h1>
            <p className="text-gray-500">
              {activeTab === 'overview' ? 'Real-time look at your business vitals.' : 
               activeTab === 'invoices' ? 'Manage payments and client billing.' : 
               'Deep-dive financial statements and exports.'}
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleAiAnalysis}
              disabled={isAnalyzing}
              className={`flex items-center space-x-2 px-6 py-2 rounded-xl font-semibold text-white transition-all shadow-lg ${
                isAnalyzing ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-200'
              }`}
            >
              <svg className={`w-5 h-5 ${isAnalyzing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>{isAnalyzing ? 'Analyzing...' : 'AI Business Audit'}</span>
            </button>
          </div>
        </div>

        {/* AI Insight Overlay */}
        {aiAnalysis && (
          <div className="mb-8 bg-blue-50 border border-blue-100 rounded-2xl p-6 relative overflow-hidden animate-fadeIn">
            <div className="absolute top-0 right-0 p-2">
              <button onClick={() => setAiAnalysis(null)} className="text-blue-400 hover:text-blue-600 p-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-200 shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-blue-900 mb-2">Gemini Smart Advisory</h4>
                <div className="text-blue-800 leading-relaxed text-sm whitespace-pre-wrap font-medium">{aiAnalysis}</div>
              </div>
            </div>
          </div>
        )}

        {/* Conditional Content based on Tab */}
        {activeTab === 'overview' && (
          <div className="animate-fadeIn">
            <SummaryCards totalIncome={24500} totalExpenses={14200} pendingInvoices={3} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <CashFlowChart />
              <ExpenseBreakdown />
            </div>
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-gray-900">Recent Transactions</h3>
                <button className="text-sm text-blue-600 font-bold hover:underline">Download CSV</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
                    <tr>
                      <th className="px-8 py-4">Date</th>
                      <th className="px-8 py-4">Description</th>
                      <th className="px-8 py-4">Category</th>
                      <th className="px-8 py-4">Amount</th>
                      <th className="px-8 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {MOCK_TRANSACTIONS.map((tx) => (
                      <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-8 py-5 text-sm text-gray-500">{tx.date}</td>
                        <td className="px-8 py-5 text-sm font-bold text-gray-900">{tx.description}</td>
                        <td className="px-8 py-5 text-sm">
                          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold">{tx.category}</span>
                        </td>
                        <td className={`px-8 py-5 text-sm font-bold ${tx.category === 'Income' ? 'text-green-600' : 'text-gray-900'}`}>
                          {tx.category === 'Income' ? '+' : '-'}${tx.amount.toFixed(2)}
                        </td>
                        <td className="px-8 py-5 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            tx.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div className="animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm font-medium text-gray-500">Unpaid Invoices</p>
                <h3 className="text-3xl font-extrabold text-red-500 mt-2">$4,250.00</h3>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-sm font-medium text-gray-500">Scheduled for Today</p>
                <h3 className="text-3xl font-extrabold text-blue-600 mt-2">$1,200.00</h3>
              </div>
              <button className="bg-blue-600 p-6 rounded-2xl shadow-xl shadow-blue-100 text-white font-bold flex flex-col items-center justify-center hover:bg-blue-700 transition-all">
                <span className="text-2xl mb-1">+</span>
                Create New Invoice
              </button>
            </div>
            
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-8 border-b border-gray-50">
                <h3 className="font-bold text-gray-900">Invoice History</h3>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_INVOICES.map((inv) => (
                  <div key={inv.id} className="p-6 rounded-2xl border-2 border-gray-100 hover:border-blue-200 transition-all">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded mb-2 block w-fit">{inv.id}</span>
                        <h4 className="font-bold text-gray-900 text-lg">{inv.clientName}</h4>
                      </div>
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                        inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 
                        inv.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {inv.status}
                      </span>
                    </div>
                    <div className="mb-6">
                      <div className="text-2xl font-black text-gray-900">${inv.amount.toLocaleString()}</div>
                      <div className="text-xs text-gray-500 mt-1">Due Date: {inv.dueDate}</div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="flex-1 py-2 bg-gray-50 text-gray-700 font-bold rounded-xl text-xs hover:bg-gray-100">View</button>
                      <button className="flex-1 py-2 bg-blue-600 text-white font-bold rounded-xl text-xs hover:bg-blue-700">Remind</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Profit & Loss Statement</h3>
                <p className="text-gray-500 mb-8">Generate a detailed summary of revenues, costs, and expenses.</p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <span className="font-medium">Annual Report 2023</span>
                    <button className="text-blue-600 font-bold text-sm">Download PDF</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <span className="font-medium">Q3 2023 Summary</span>
                    <button className="text-blue-600 font-bold text-sm">Download PDF</button>
                  </div>
                </div>
              </div>
              <div className="bg-blue-600 p-8 rounded-3xl shadow-xl shadow-blue-100 text-white">
                <h3 className="text-xl font-bold mb-6">Custom Tax Report</h3>
                <p className="text-blue-100 mb-8">We can prepare a custom reporting package for your tax filing requirements.</p>
                <button 
                  onClick={() => setShowPackageForm(!showPackageForm)}
                  className="w-full py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-gray-50 transition-all"
                >
                  {showPackageForm ? 'Cancel Request' : 'Request Custom Package'}
                </button>
              </div>
            </div>

            {showPackageForm && (
              <div className="mt-12 bg-white p-8 rounded-3xl border border-blue-100 shadow-xl max-w-2xl mx-auto animate-fadeIn">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Request Details</h3>
                <form action="https://formspree.io/f/xgoejlvj" method="POST" className="space-y-6">
                  <input type="hidden" name="_subject" value="New Custom Package Request" />
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Target Year/Quarter</label>
                    <input name="period" required type="text" placeholder="e.g. FY 2024" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Notes</label>
                    <textarea name="notes" rows={3} placeholder="Specific requirements or deadlines..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all">
                    Submit Request via Formspree
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default ClientDashboard;
