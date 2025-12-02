import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Twitter, Github, Globe } from 'lucide-react';
import { Marketplace } from './components/Marketplace';
import { BulkOrder } from './components/BulkOrder';
import { Support } from './components/Support';

type View = 'marketplace' | 'bulk' | 'support';

function App() {
  const [currentView, setCurrentView] = useState<View>('marketplace');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (view: View) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const NavLink = ({ view, label }: { view: View; label: string }) => (
    <button
      onClick={() => navigate(view)}
      className={`text-sm font-medium transition-colors ${
        currentView === view ? 'text-white' : 'text-gray-400 hover:text-white'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-brand-500/30 selection:text-brand-200 flex flex-col">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => navigate('marketplace')}
            >
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                 <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                SocialVault
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
               <NavLink view="marketplace" label="Marketplace" />
               <NavLink view="bulk" label="Bulk Order" />
               <NavLink view="support" label="Support" />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-400 hover:text-white"
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-900 border-b border-gray-800">
             <div className="px-4 pt-2 pb-4 space-y-1">
                <button 
                  onClick={() => navigate('marketplace')}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentView === 'marketplace' ? 'bg-gray-800 text-white' : 'text-gray-400'}`}>
                  Marketplace
                </button>
                <button 
                  onClick={() => navigate('bulk')}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentView === 'bulk' ? 'bg-gray-800 text-white' : 'text-gray-400'}`}>
                  Bulk Order
                </button>
                <button 
                  onClick={() => navigate('support')}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentView === 'support' ? 'bg-gray-800 text-white' : 'text-gray-400'}`}>
                  Support
                </button>
             </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <div className="flex-grow">
        {currentView === 'marketplace' && <Marketplace />}
        {currentView === 'bulk' && <BulkOrder />}
        {currentView === 'support' && <Support />}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-brand-600 rounded flex items-center justify-center">
                 <ShoppingBag className="w-3 h-3 text-white" />
              </div>
              <span className="text-lg font-bold text-white">SocialVault</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <button onClick={() => navigate('marketplace')} className="hover:text-white transition-colors">Marketplace</button>
              <button onClick={() => navigate('bulk')} className="hover:text-white transition-colors">Bulk Orders</button>
              <button onClick={() => navigate('support')} className="hover:text-white transition-colors">Support</button>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>

            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-gray-600">
            &copy; {new Date().getFullYear()} SocialVault. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;