import React from 'react';
import { Account, COUNTRY_LABELS } from '../types';
import { SocialIcon } from './SocialIcon';
import { Shield } from 'lucide-react';

interface AccountCardProps {
  account: Account;
  onClick: (account: Account) => void;
}

const FLAG_MAP: Record<string, string> = {
  US: '🇺🇸',
  UK: '🇬🇧',
  CA: '🇨🇦',
  AU: '🇦🇺',
  DE: '🇩🇪',
};

export const AccountCard: React.FC<AccountCardProps> = ({ account, onClick }) => {
  const getGlowColor = () => {
    switch (account.platform) {
      case 'Facebook': return 'group-hover:shadow-blue-500/20 group-hover:border-blue-500/50';
      case 'Instagram': return 'group-hover:shadow-pink-500/20 group-hover:border-pink-500/50';
      case 'TikTok': return 'group-hover:shadow-gray-100/20 group-hover:border-gray-100/50';
      case 'Snapchat': return 'group-hover:shadow-yellow-400/20 group-hover:border-yellow-400/50';
      case 'Discord': return 'group-hover:shadow-indigo-500/20 group-hover:border-indigo-500/50';
      default: return '';
    }
  };

  const getPlatformIconColor = () => {
    switch (account.platform) {
      case 'Facebook': return 'text-blue-500';
      case 'Instagram': return 'text-pink-500';
      case 'TikTok': return 'text-white';
      case 'Snapchat': return 'text-yellow-400';
      case 'Discord': return 'text-indigo-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div 
      onClick={() => onClick(account)}
      className={`group relative bg-gray-900 border border-gray-800 rounded-xl p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${getGlowColor()}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 bg-gray-800 rounded-lg ${getPlatformIconColor()}`}>
          <SocialIcon platform={account.platform} className="w-6 h-6" />
        </div>
        <div className="flex gap-2">
           <span className="bg-gray-800 border border-gray-700 text-gray-300 text-xs px-2 py-1 rounded-md font-medium">
             {FLAG_MAP[account.country]} {account.country}
           </span>
           <span className="bg-gray-800 border border-gray-700 text-gray-300 text-xs px-2 py-1 rounded-md font-medium">
             {account.age}
           </span>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-white font-semibold text-lg truncate pr-2">{account.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          {account.platform !== 'Discord' && (
            <p className="text-gray-400 text-sm">
               {account.followers.toLocaleString()} {account.platform === 'Facebook' ? 'friends' : 'followers'}
            </p>
          )}
          {account.verified && <Shield className="w-3 h-3 text-green-400" />}
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800/50">
        <span className="text-2xl font-bold text-white">${account.price}</span>
        <button className="text-sm font-medium text-brand-500 group-hover:text-brand-400 transition-colors">
          View Details &rarr;
        </button>
      </div>
    </div>
  );
};