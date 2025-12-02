import React, { useState, useEffect } from 'react';
import { Account, COUNTRY_LABELS } from '../types';
import { SocialIcon } from './SocialIcon';
import { Check, Shield, Copy, Loader2, X, RefreshCw, AlertCircle } from 'lucide-react';

interface AccountModalProps {
  account: Account;
  onClose: () => void;
}

type CheckoutStep = 'details' | 'payment' | 'processing' | 'refresh_prompt';

export const AccountModal: React.FC<AccountModalProps> = ({ account, onClose }) => {
  const [step, setStep] = useState<CheckoutStep>('details');
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes in seconds
  const [btcPrice, setBtcPrice] = useState<number | null>(null);

  useEffect(() => {
    // Fetch BTC Price with a timeout to prevent hanging
    const fetchPrice = async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 second timeout

      try {
        const res = await fetch('https://api.coinbase.com/v2/prices/BTC-USD/spot', {
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        setBtcPrice(parseFloat(data.data.amount));
      } catch (err) {
        console.warn("Failed to fetch BTC price or timed out, using fallback:", err);
        setBtcPrice(98000); // Fallback price (~$98k)
      }
    };

    fetchPrice();
  }, []);

  useEffect(() => {
    let timer: number;
    if (step === 'payment' && timeLeft > 0) {
      timer = window.setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [step, timeLeft]);

  useEffect(() => {
    if (step === 'processing') {
      const timer = setTimeout(() => {
        setStep('refresh_prompt');
      }, 8000); // Load for 8 seconds
      return () => clearTimeout(timer);
    }
  }, [step]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add toast here
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  const getPlatformColor = (platform: string) => {
     switch (platform) {
      case 'Facebook': return 'text-blue-500';
      case 'Instagram': return 'text-pink-500';
      case 'TikTok': return 'text-white';
      case 'Snapchat': return 'text-yellow-400';
      case 'Discord': return 'text-indigo-400';
      default: return 'text-gray-400';
    }
  };

  const btcAmount = btcPrice ? (account.price / btcPrice).toFixed(8) : '...';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800 bg-gray-900/50">
          <div className="flex items-center gap-3">
             <div className={`p-2 rounded-lg bg-gray-800 ${getPlatformColor(account.platform)}`}>
                <SocialIcon platform={account.platform} className="w-6 h-6" />
             </div>
             <div>
               <h3 className="text-xl font-bold text-white">{account.platform} Account</h3>
               <p className="text-sm text-gray-400">ID: {account.id.split('_')[2]}</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-800 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'details' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <img src={account.avatarUrl} alt={account.name} className="w-20 h-20 rounded-full border-2 border-gray-700" />
                 <div>
                    <h2 className="text-2xl font-bold text-white">{account.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {COUNTRY_LABELS[account.country]}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
                        {account.age} Old
                      </span>
                      {account.verified && (
                         <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20 flex items-center gap-1">
                           <Shield className="w-3 h-3" /> Verified
                         </span>
                      )}
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 {account.platform !== 'Discord' && (
                   <div className="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50">
                      <p className="text-sm text-gray-400">Followers/Friends</p>
                      <p className="text-xl font-bold text-white mt-1">{account.followers.toLocaleString()}</p>
                   </div>
                 )}
                 <div className="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50">
                    <p className="text-sm text-gray-400">Engagement Score</p>
                    <p className="text-xl font-bold text-green-400 mt-1">High</p>
                 </div>
                 <div className="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50">
                    <p className="text-sm text-gray-400">Account Status</p>
                    <p className="text-xl font-bold text-blue-400 mt-1">Clean</p>
                 </div>
                 <div className="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50">
                    <p className="text-sm text-gray-400">Delivery</p>
                    <p className="text-xl font-bold text-white mt-1">Instant</p>
                 </div>
              </div>

              <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Price</p>
                  <p className="text-3xl font-bold text-white">${account.price}</p>
                </div>
                <button 
                  onClick={() => setStep('payment')}
                  className="px-8 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-500/20 active:scale-95">
                  Buy Now
                </button>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-gray-400 mb-2">Send exactly</p>
                {btcPrice ? (
                  <p className="text-2xl font-bold text-crypto-500">{btcAmount} BTC</p>
                ) : (
                  <div className="flex flex-col items-center justify-center py-2 space-y-2">
                    <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
                    <span className="text-sm text-gray-500">Calculating...</span>
                  </div>
                )}
                <p className="text-sm text-gray-500 mt-1">≈ ${account.price} USD</p>
              </div>

              <div className="bg-white p-4 rounded-xl w-48 h-48 mx-auto flex items-center justify-center">
                 {/* Placeholder QR */}
                 <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=bc1quf2zh2qc77zd9jhq0fdrc7c9fkkdk24gxglspv`} alt="BTC QR" className="w-full h-full" />
              </div>

              <div className="space-y-3">
                 <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>Wallet Address</span>
                    <span className="text-red-400 font-mono">{formatTime(timeLeft)}</span>
                 </div>
                 <div className="flex items-center gap-2 p-3 bg-gray-800 rounded-lg border border-gray-700">
                    <code className="flex-1 text-sm text-gray-300 font-mono truncate">bc1quf2zh2qc77zd9jhq0fdrc7c9fkkdk24gxglspv</code>
                    <button onClick={() => handleCopy('bc1quf2zh2qc77zd9jhq0fdrc7c9fkkdk24gxglspv')} className="p-2 hover:bg-gray-700 rounded transition-colors text-gray-400 hover:text-white">
                      <Copy className="w-4 h-4" />
                    </button>
                 </div>
              </div>

              <button 
                onClick={() => setStep('processing')}
                disabled={!btcPrice}
                className="w-full py-3 bg-crypto-500 hover:bg-orange-400 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold rounded-xl transition-all mt-4">
                I Have Sent Payment
              </button>
            </div>
          )}

          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
               <Loader2 className="w-16 h-16 text-brand-500 animate-spin" />
               <h3 className="text-xl font-bold text-white">Verifying Transaction...</h3>
               <p className="text-gray-400 text-center max-w-xs">Please wait while we confirm the blockchain confirmation. This usually takes less than a minute.</p>
            </div>
          )}

          {step === 'refresh_prompt' && (
            <div className="flex flex-col items-center justify-center py-8 space-y-6">
              <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <AlertCircle className="w-10 h-10 text-yellow-500" />
              </div>
              <div className="text-center space-y-2">
                 <h3 className="text-2xl font-bold text-white">Confirmation Pending</h3>
                 <p className="text-gray-400 max-w-sm mx-auto">We are still waiting for the blockchain to confirm your transaction. Please refresh the page to update the status.</p>
              </div>
              
              <button 
                onClick={handleRefresh}
                className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                <RefreshCw className="w-5 h-5" />
                Refresh Page
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};