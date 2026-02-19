import React, { useState } from 'react';
import { Search, Bell, User, Settings, LogOut } from 'lucide-react';

interface NavbarProps {
  user: any;
  onLogout: () => void;
  onSearch: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onSearch }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black/98 to-transparent">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6 md:space-x-8">
              <h1 className="text-red-600 text-2xl md:text-3xl font-bold hover:text-red-500 transition-colors duration-200">KodFlix</h1>
              
              <div className="hidden md:flex items-center space-x-4 md:space-x-6">
                <button className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium hover:scale-105 transform">Home</button>
                <button className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium hover:scale-105 transform">TV Shows</button>
                <button className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium hover:scale-105 transform">Movies</button>
                <button className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium hover:scale-105 transform">New & Popular</button>
                <button className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium hover:scale-105 transform">My List</button>
              </div>
            </div>

            <div className="flex items-center space-x-3 md:space-x-4">
              {showSearch ? (
                <form onSubmit={handleSearch} className="flex items-center">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search movies..."
                    className="bg-white/10 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 border border-white/20 text-sm md:text-base transition-all duration-200"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-all duration-200 text-sm md:text-base font-medium transform hover:scale-105"
                  >
                    Search
                  </button>
                  <button
                    onClick={() => {
                      setShowSearch(false);
                      setSearchQuery('');
                    }}
                    className="ml-2 text-white hover:text-gray-300 transition-colors duration-200 text-sm md:text-base"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setShowSearch(true)}
                  className="text-white hover:text-gray-300 transition-all duration-200 transform hover:scale-110"
                >
                  <Search className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              )}
              
              <button className="text-white hover:text-gray-300 transition-all duration-200 transform hover:scale-110">
                <Bell className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 text-white hover:text-gray-300 transition-all duration-200"
                >
                  <User className="w-5 h-5 md:w-6 md:h-6" />
                  <span className="hidden md:block text-sm">{user?.name || 'User'}</span>
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-xl border border-white/10">
                    <div className="p-4 border-b border-white/10">
                      <p className="text-white font-medium text-sm">{user?.name || 'User'}</p>
                      <p className="text-gray-400 text-xs">{user?.email || 'user@example.com'}</p>
                    </div>
                    <div className="py-2">
                      <button className="w-full text-left px-4 py-2 text-white hover:bg-white/10 transition-colors flex items-center space-x-2 text-sm">
                        <Settings className="w-4 h-4" />
                        <span>Settings</span>
                      </button>
                      <button
                        onClick={onLogout}
                        className="w-full text-left px-4 py-2 text-white hover:bg-white/10 transition-colors flex items-center space-x-2 text-sm"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="h-16 md:h-20"></div>
    </>
  );
};

export default Navbar;
