import React, { useState, useMemo } from 'react';
import { MOCK_ACCOUNTS } from '../data';
import { Account, FilterState, Platform, AccountAge, Country } from '../types';
import { AccountCard } from './AccountCard';
import { AccountModal } from './AccountModal';
import { SocialIcon } from './SocialIcon';
import { Search } from 'lucide-react';

const PLATFORMS: Platform[] = ['Facebook', 'Instagram', 'TikTok', 'Snapchat', 'Discord'];
const AGES: AccountAge[] = ['3y', '5y', '7y', '10y'];
const COUNTRIES: Country[] = ['US', 'UK', 'CA', 'AU', 'DE'];

export const Marketplace: React.FC = () => {
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    platform: 'All',
    age: 'All',
    country: 'All',
  });

  const filteredAccounts = useMemo(() => {
    return MOCK_ACCOUNTS.filter(acc => {
      if (filters.platform !== 'All' && acc.platform !== filters.platform) return false;
      if (filters.age !== 'All' && acc.age !== filters.age) return false;
      if (filters.country !== 'All' && acc.country !== filters.country) return false;
      return true;
    });
  }, [filters]);

  return (
    <>
      {/* Hero Section */}
      <div className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-brand-600/10 blur-[100px] rounded-full -z-10"></div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Premium Social Media Assets
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Acquire aged, verified, and established social media accounts anonymously. 
          Instant delivery. Bitcoin accepted.
        </p>
        
        {/* Quick Stats */}
        <div className="flex flex-wrap justify-center gap-8 text-center text-sm">
           <div>
             <span className="block text-2xl font-bold text-white">12,000+</span>
             <span className="text-gray-500">Accounts Sold</span>
           </div>
           <div>
             <span className="block text-2xl font-bold text-white">4.9/5</span>
             <span className="text-gray-500">Trust Score</span>
           </div>
           <div>
             <span className="block text-2xl font-bold text-white">100%</span>
             <span className="text-gray-500">Anonymous</span>
           </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        
        {/* Filters */}
        <div className="sticky top-20 z-30 bg-gray-950/95 backdrop-blur-sm py-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:rounded-2xl sm:bg-gray-900/50 sm:border sm:border-gray-800/50 mb-8 shadow-2xl shadow-black/50">
           <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar px-1">
                 <button 
                    onClick={() => setFilters(f => ({ ...f, platform: 'All' }))}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                       filters.platform === 'All' ? 'bg-white text-black' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}>
                    All Platforms
                 </button>
                 {PLATFORMS.map(p => (
                    <button 
                       key={p}
                       onClick={() => setFilters(f => ({ ...f, platform: p }))}
                       className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-2 transition-all ${
                          filters.platform === p ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                       }`}>
                       <SocialIcon platform={p} className="w-4 h-4" />
                       {p}
                    </button>
                 ))}
              </div>

              <div className="flex gap-4 w-full md:w-auto">
                 <select 
                   value={filters.age}
                   onChange={(e) => setFilters(f => ({ ...f, age: e.target.value as AccountAge | 'All' }))}
                   className="bg-gray-800 border-none text-gray-300 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block w-full p-2.5">
                    <option value="All">Any Age</option>
                    {AGES.map(age => <option key={age} value={age}>{age} Old</option>)}
                 </select>

                 <select 
                   value={filters.country}
                   onChange={(e) => setFilters(f => ({ ...f, country: e.target.value as Country | 'All' }))}
                   className="bg-gray-800 border-none text-gray-300 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block w-full p-2.5">
                    <option value="All">Any Country</option>
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                 </select>
              </div>

           </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 flex items-center justify-between">
           <p className="text-gray-400">
              Showing <span className="text-white font-bold">{filteredAccounts.length}</span> verified accounts
           </p>
        </div>

        {/* Grid */}
        {filteredAccounts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAccounts.map(account => (
              <AccountCard 
                key={account.id} 
                account={account} 
                onClick={setSelectedAccount} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
             <div className="inline-block p-4 rounded-full bg-gray-800 mb-4">
                <Search className="w-8 h-8 text-gray-400" />
             </div>
             <h3 className="text-xl font-bold text-white">No accounts found</h3>
             <p className="text-gray-500 mt-2">Try adjusting your filters to find what you're looking for.</p>
          </div>
        )}

      </main>

      {/* Modal */}
      {selectedAccount && (
        <AccountModal 
          account={selectedAccount} 
          onClose={() => setSelectedAccount(null)} 
        />
      )}
    </>
  );
};