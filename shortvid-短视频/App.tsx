import React, { useState, useEffect } from 'react';
import { HashRouter } from 'react-router-dom';
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import VideoCard from './components/VideoCard';
import Footer from './components/Footer';
import UploadModal from './components/UploadModal';
import VideoPlayerModal from './components/VideoPlayerModal';
import { MOCK_VIDEOS, CATEGORIES } from './constants';
import { Video } from './types';
import { smartSearch } from './services/geminiService';
import { Loader2, SearchX, Upload, Camera } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [videos, setVideos] = useState<Video[]>(MOCK_VIDEOS);
  const [displayVideos, setDisplayVideos] = useState<Video[]>(MOCK_VIDEOS);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // New State for Video Player
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  useEffect(() => {
    filterVideos();
  }, [activeCategory, videos, searchQuery]);

  const filterVideos = async () => {
    let filtered = videos;

    // 1. Filter by Category
    if (activeCategory === 'all') {
        filtered = videos;
    } else if (activeCategory === 'my-works') {
        // Filter videos uploaded by current user (Author name "你" is set in UploadModal)
        filtered = videos.filter(v => v.author.name === '你');
    } else {
        filtered = videos.filter(v => v.category.toLowerCase() === activeCategory.toLowerCase());
    }

    // 2. Filter by Search Query (Basic + Smart fallback)
    if (searchQuery) {
      // Simple local filter first
      const basicFilter = filtered.filter(v => 
        v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.author.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (basicFilter.length > 0) {
        setDisplayVideos(basicFilter);
      } else {
        // If no direct matches, try Smart Search (mocked or API if key exists)
        setIsSearching(true);
        const allTitles = videos.map(v => v.title);
        const smartMatches = await smartSearch(searchQuery, allTitles);
        
        if (smartMatches.length > 0) {
          const smartFiltered = videos.filter(v => smartMatches.includes(v.title));
          setDisplayVideos(smartFiltered);
        } else {
           setDisplayVideos([]);
        }
        setIsSearching(false);
      }
    } else {
      setDisplayVideos(filtered);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleUpload = (newVideo: Video) => {
    // When uploading, add to start of list and switch to "My Works" to show it
    setVideos([newVideo, ...videos]);
    setActiveCategory('my-works');
  };

  const getCategoryName = (id: string) => {
    return CATEGORIES.find(c => c.id === id)?.name || id;
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col font-sans text-gray-100">
        
        <Header 
          onSearch={handleSearch} 
          onUploadClick={() => setIsUploadModalOpen(true)} 
        />
        
        <CategoryNav 
          activeCategory={activeCategory} 
          onSelectCategory={setActiveCategory} 
        />

        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl relative z-10">
          
          {searchQuery && (
             <div className="mb-6 flex items-center justify-between bg-black/20 backdrop-blur-sm p-4 rounded-xl border border-white/5">
                <h2 className="text-xl font-semibold text-white">
                  "{searchQuery}" 的搜索结果
                </h2>
                {isSearching && (
                    <div className="flex items-center text-sm text-rose-400">
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        AI 正在分析相关性...
                    </div>
                )}
             </div>
          )}

          {!searchQuery && activeCategory !== 'all' && (
             <div className="mb-8">
               <h2 className="text-3xl font-bold text-white capitalize tracking-tight drop-shadow-lg flex items-center">
                 {activeCategory === 'my-works' && <Camera className="w-8 h-8 mr-3 text-rose-500" />}
                 {getCategoryName(activeCategory)} <span className="text-rose-500 ml-2">视频</span>
               </h2>
             </div>
          )}

          {/* Video Grid */}
          {displayVideos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayVideos.map((video) => (
                <VideoCard 
                  key={video.id} 
                  video={video} 
                  onClick={setSelectedVideo} // Pass the click handler
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 min-h-[400px]">
               {isSearching ? (
                   <div className="text-center">
                        <Loader2 className="w-10 h-10 animate-spin mx-auto text-rose-500 mb-4" />
                        <p>AI 正在深度搜索...</p>
                   </div>
               ) : activeCategory === 'my-works' ? (
                   // Special Empty State for My Works
                   <div className="text-center animate-in fade-in zoom-in duration-500">
                        <div className="relative w-24 h-24 mx-auto mb-6 group">
                            <div className="absolute inset-0 bg-rose-500/20 rounded-full blur-xl group-hover:bg-rose-500/40 transition-colors"></div>
                            <div className="relative w-full h-full bg-black/50 rounded-full flex items-center justify-center border-2 border-dashed border-rose-500/50 group-hover:border-rose-500 transition-colors">
                                <Upload className="w-10 h-10 text-rose-500 group-hover:scale-110 transition-transform duration-300" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-white mb-2">你还没有上传任何作品</p>
                        <p className="text-gray-400 mb-8 max-w-md mx-auto">
                            分享你的精彩时刻，让世界看到你的才华！使用 AI 助手一键生成爆款标题。
                        </p>
                        <button 
                            onClick={() => setIsUploadModalOpen(true)}
                            className="px-8 py-3 bg-gradient-to-r from-rose-600 to-purple-600 text-white font-bold rounded-full hover:from-rose-500 hover:to-purple-500 shadow-[0_0_20px_rgba(225,29,72,0.4)] hover:shadow-[0_0_30px_rgba(225,29,72,0.6)] transform hover:-translate-y-1 transition-all duration-300 flex items-center mx-auto"
                        >
                            <Camera className="w-5 h-5 mr-2" />
                            立即创作
                        </button>
                   </div>
               ) : (
                   <div className="text-center">
                        <SearchX className="w-16 h-16 mx-auto text-gray-500 mb-4" />
                        <p className="text-lg font-medium text-white">未找到相关视频</p>
                        <p className="text-sm">请尝试调整搜索关键词或切换分类</p>
                   </div>
               )}
            </div>
          )}
        </main>

        <Footer />

        <UploadModal 
          isOpen={isUploadModalOpen} 
          onClose={() => setIsUploadModalOpen(false)} 
          onUpload={handleUpload} 
        />
        
        {/* Video Player Overlay */}
        <VideoPlayerModal 
          video={selectedVideo} 
          onClose={() => setSelectedVideo(null)} 
        />
        
      </div>
    </HashRouter>
  );
};

export default App;