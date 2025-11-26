import React, { useState } from 'react';
import { Search, Upload, User, Video as VideoIcon, Menu } from 'lucide-react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onUploadClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onUploadClick }) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue);
  };

  return (
    <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => window.location.reload()}>
            <div className="relative">
                <div className="absolute inset-0 bg-rose-500 blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                <VideoIcon className="relative h-9 w-9 text-rose-500 transition-transform group-hover:scale-110 group-hover:rotate-6 duration-300" />
            </div>
            <span className="ml-3 text-2xl font-bold tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-purple-500">Short</span>
              <span className="text-white">Vid</span>
            </span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSubmit} className="w-full relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-rose-400 transition-colors" />
              </div>
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-white/10 rounded-full leading-5 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:bg-black/50 focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-300 shadow-inner"
                placeholder="搜索视频、创作者或标签..."
              />
            </form>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-5">
            <button className="p-2 rounded-full text-gray-300 hover:bg-white/10 hover:text-white transition-all md:hidden">
              <Search className="h-6 w-6" />
            </button>
            
            <button 
              onClick={onUploadClick}
              className="hidden md:flex items-center space-x-2 px-6 py-2.5 border border-transparent text-sm font-bold rounded-full text-white bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 shadow-[0_0_15px_rgba(225,29,72,0.4)] hover:shadow-[0_0_25px_rgba(225,29,72,0.6)] transform hover:-translate-y-0.5 transition-all duration-300"
            >
              <Upload className="h-4 w-4" />
              <span>上传视频</span>
            </button>

            <button className="p-0.5 rounded-full group">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center overflow-hidden border border-white/20 group-hover:border-rose-500 transition-colors shadow-lg">
                <User className="h-5 w-5 text-gray-300 group-hover:text-white" />
              </div>
            </button>
            
            <button className="md:hidden p-2 text-gray-300 hover:text-white">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;