import React from 'react';
import { Package, Check, ArrowRight, Mail } from 'lucide-react';

export const BulkOrder: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero */}
      <div className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-purple-600/10 blur-[100px] rounded-full -z-10"></div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Bulk Purchasing Power
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Scale your operation instantly. Get exclusive discounts on orders of 50+ accounts.
          Dedicated support and custom sourcing included.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        
        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
           {/* Tier 1 */}
           <div className="p-8 rounded-2xl bg-gray-900 border border-gray-800 flex flex-col hover:border-gray-700 transition-colors">
              <div className="mb-4 p-3 bg-gray-800 rounded-lg w-fit">
                 <Package className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Starter Bulk</h3>
              <p className="text-gray-400 text-sm mb-6">Perfect for small agencies testing new waters.</p>
              <div className="text-3xl font-bold text-white mb-6">10% <span className="text-lg font-normal text-gray-500">Discount</span></div>
              
              <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-blue-500" /> 10-49 Accounts
                 </li>
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-blue-500" /> Mixed Platforms
                 </li>
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-blue-500" /> Standard Support
                 </li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-gray-700 text-white font-semibold hover:bg-gray-800 transition-colors">Select Tier</button>
           </div>

           {/* Tier 2 */}
           <div className="relative p-8 rounded-2xl bg-gray-900 border border-brand-500/50 flex flex-col shadow-2xl shadow-brand-900/20">
              <div className="absolute top-0 right-0 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
              <div className="mb-4 p-3 bg-brand-900/30 rounded-lg w-fit">
                 <Package className="w-6 h-6 text-brand-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Agency Growth</h3>
              <p className="text-gray-400 text-sm mb-6">For expanding teams needing consistent inventory.</p>
              <div className="text-3xl font-bold text-white mb-6">20% <span className="text-lg font-normal text-gray-500">Discount</span></div>
              
              <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-brand-500" /> 50-199 Accounts
                 </li>
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-brand-500" /> Specific Age/Country
                 </li>
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-brand-500" /> Priority Support
                 </li>
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-brand-500" /> 7-Day Replacement
                 </li>
              </ul>
              <button className="w-full py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-500 transition-colors shadow-lg shadow-brand-500/20">Contact Sales</button>
           </div>

           {/* Tier 3 */}
           <div className="p-8 rounded-2xl bg-gray-900 border border-gray-800 flex flex-col hover:border-gray-700 transition-colors">
              <div className="mb-4 p-3 bg-gray-800 rounded-lg w-fit">
                 <Package className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
              <p className="text-gray-400 text-sm mb-6">Maximum volume for large scale operations.</p>
              <div className="text-3xl font-bold text-white mb-6">35% <span className="text-lg font-normal text-gray-500">Discount</span></div>
              
              <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-purple-500" /> 200+ Accounts
                 </li>
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-purple-500" /> Custom Sourcing
                 </li>
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-purple-500" /> Dedicated Manager
                 </li>
                 <li className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-purple-500" /> API Access
                 </li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-gray-700 text-white font-semibold hover:bg-gray-800 transition-colors">Select Tier</button>
           </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-8">
           <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Start Your Bulk Order</h2>
              <p className="text-gray-400">Fill out the form below and our team will get back to you with a custom quote within 24 hours.</p>
           </div>

           <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Contact Name / Alias</label>
                    <input type="text" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" placeholder="Enter name" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                    <input type="email" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" placeholder="Enter email" />
                 </div>
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Interested Platforms</label>
                  <select className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all">
                      <option>Mixed Assortment</option>
                      <option>Facebook Only</option>
                      <option>Instagram Only</option>
                      <option>TikTok Only</option>
                      <option>Snapchat Only</option>
                      <option>Discord Only</option>
                  </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Estimated Quantity</label>
                    <input type="number" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" placeholder="e.g. 100" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Target Budget (USD)</label>
                    <input type="text" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" placeholder="$500 - $1000" />
                 </div>
              </div>

              <div>
                 <label className="block text-sm font-medium text-gray-400 mb-2">Additional Requirements</label>
                 <textarea rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" placeholder="Specific countries, ages, or niches..."></textarea>
              </div>

              <button className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2 group">
                 <Mail className="w-5 h-5" />
                 Submit Inquiry
                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
           </form>
        </div>

      </div>
    </div>
  );
};