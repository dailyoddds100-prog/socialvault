import React from 'react';
import { HelpCircle, MessageSquare, ShieldCheck, RefreshCw, Send } from 'lucide-react';

export const Support: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero */}
      <div className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-green-600/10 blur-[100px] rounded-full -z-10"></div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Help & Support
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Have questions? We're here to help you 24/7. Browse our FAQs or submit a ticket below.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
         
         {/* FAQ Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
               <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-blue-500" />
               </div>
               <h3 className="text-lg font-bold text-white mb-2">Is this service anonymous?</h3>
               <p className="text-gray-400 text-sm leading-relaxed">
                  Yes, 100%. We do not require ID verification or personal details. Payments are processed via Bitcoin to ensure privacy.
               </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
               <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-green-500" />
               </div>
               <h3 className="text-lg font-bold text-white mb-2">How do I receive the accounts?</h3>
               <p className="text-gray-400 text-sm leading-relaxed">
                  After payment confirmation (usually 1-2 blockchain confirmations), account credentials are automatically displayed on your screen and downloadable as a text file.
               </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
               <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                  <RefreshCw className="w-6 h-6 text-purple-500" />
               </div>
               <h3 className="text-lg font-bold text-white mb-2">What is the replacement policy?</h3>
               <p className="text-gray-400 text-sm leading-relaxed">
                  We offer a 48-hour warranty. If an account is locked upon first login, we will replace it instantly. Please check accounts immediately upon purchase.
               </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
               <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4">
                  <HelpCircle className="w-6 h-6 text-yellow-500" />
               </div>
               <h3 className="text-lg font-bold text-white mb-2">Do you sell hacked accounts?</h3>
               <p className="text-gray-400 text-sm leading-relaxed">
                  Absolutely not. All accounts are created by our team or ethically sourced from owners looking to sell. We strictly prohibit stolen assets.
               </p>
            </div>
         </div>

         {/* Support Form */}
         <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
               <MessageSquare className="w-6 h-6 text-brand-500" />
               Open a Support Ticket
            </h2>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                     <label className="block text-sm font-medium text-gray-400 mb-2">Order ID (if applicable)</label>
                     <input type="text" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" placeholder="#ORD-..." />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                     <input type="email" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" placeholder="your@email.com" />
                  </div>
               </div>

               <div>
                   <label className="block text-sm font-medium text-gray-400 mb-2">Issue Type</label>
                   <select className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all">
                       <option>Login Issue</option>
                       <option>Payment Not Detected</option>
                       <option>General Question</option>
                       <option>Report a Bug</option>
                   </select>
               </div>

               <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" placeholder="Describe your issue in detail..."></textarea>
               </div>

               <button className="w-full py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  Submit Ticket
               </button>
            </form>
         </div>

      </div>
    </div>
  );
};