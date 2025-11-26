import React, { useEffect } from 'react';
import { X, ThumbsUp, Share2, MessageCircle, Heart, Send } from 'lucide-react';
import { Video } from '../types';

interface VideoPlayerModalProps {
  video: Video | null;
  onClose: () => void;
}

const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    if (video) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [video]);

  if (!video) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/95 backdrop-blur-xl"
        onClick={onClose}
      ></div>

      {/* Main Container */}
      <div className="relative w-full h-full md:h-[90vh] md:w-[90vw] max-w-7xl bg-gray-900/50 md:rounded-3xl flex flex-col md:flex-row overflow-hidden shadow-[0_0_100px_rgba(225,29,72,0.2)] border border-white/10">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-rose-600 transition-colors md:hidden"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left: Video Player */}
        <div className="flex-1 bg-black flex items-center justify-center relative group">
           <div className="absolute inset-0 bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none"></div>
           <video 
             src={video.videoUrl} 
             controls 
             autoPlay 
             className="w-full h-full max-h-[90vh] object-contain shadow-2xl"
             controlsList="nodownload"
           >
             您的浏览器不支持视频播放。
           </video>
        </div>

        {/* Right: Sidebar (Info & Comments) */}
        <div className="w-full md:w-[400px] flex flex-col bg-gray-900/90 border-l border-white/10 backdrop-blur-md">
            
            {/* Header Info */}
            <div className="p-6 border-b border-white/10">
                <div className="flex justify-between items-start">
                   <h2 className="text-xl font-bold text-white leading-snug line-clamp-2">{video.title}</h2>
                   <button onClick={onClose} className="hidden md:block text-gray-400 hover:text-rose-500 transition-colors">
                       <X className="w-6 h-6" />
                   </button>
                </div>
                
                <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <img src={video.author.avatar} className="w-10 h-10 rounded-full border-2 border-rose-500 p-0.5" alt="avatar" />
                        <div>
                            <div className="font-bold text-sm text-white hover:text-rose-400 cursor-pointer transition-colors">{video.author.name}</div>
                            <div className="text-xs text-gray-400">25.6万 粉丝</div>
                        </div>
                    </div>
                    <button className="px-4 py-1.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors shadow-[0_0_10px_rgba(225,29,72,0.4)]">
                        关注
                    </button>
                </div>
            </div>

            {/* Description & Stats */}
            <div className="p-4 space-y-4 overflow-y-auto max-h-[200px] custom-scrollbar">
                <div className="flex items-center justify-around text-gray-400 text-sm bg-white/5 py-3 rounded-xl border border-white/5">
                    <button className="flex flex-col items-center space-y-1 hover:text-rose-400 transition-colors group">
                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-rose-500/20 transition-colors">
                            <Heart className="w-5 h-5" />
                        </div>
                        <span className="text-xs">1.2万</span>
                    </button>
                    <button className="flex flex-col items-center space-y-1 hover:text-rose-400 transition-colors group">
                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-rose-500/20 transition-colors">
                             <MessageCircle className="w-5 h-5" />
                        </div>
                        <span className="text-xs">865</span>
                    </button>
                    <button className="flex flex-col items-center space-y-1 hover:text-rose-400 transition-colors group">
                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-rose-500/20 transition-colors">
                            <Share2 className="w-5 h-5" />
                        </div>
                        <span className="text-xs">分享</span>
                    </button>
                </div>
                
                <div className="text-sm text-gray-300 bg-black/20 p-3 rounded-lg border border-white/5">
                    <p>
                        {video.category === 'gaming' ? '本期带来最强攻略，记得三连支持一下哦！' : '感谢大家的观看，喜欢的话请点个关注，我们下期再见！'}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                        <span className="text-xs text-rose-400 hover:underline cursor-pointer">#{video.category}</span>
                        <span className="text-xs text-rose-400 hover:underline cursor-pointer">#推荐</span>
                        <span className="text-xs text-rose-400 hover:underline cursor-pointer">#热门</span>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">{video.date}发布 • {video.views}</div>
                </div>
            </div>

            {/* Comments Section (Simulated) */}
            <div className="flex-1 flex flex-col border-t border-white/10 bg-black/20">
                <div className="p-3 text-sm font-bold text-white border-b border-white/5">
                    评论 (865)
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex space-x-3 group">
                            <div className="w-8 h-8 rounded-full bg-gray-700 flex-shrink-0 overflow-hidden">
                                <img src={`https://picsum.photos/50/50?random=${i+200}`} alt="user" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-gray-300">用户_{Math.floor(Math.random() * 10000)}</span>
                                    <span className="text-[10px] text-gray-500">2小时前</span>
                                </div>
                                <p className="text-xs text-gray-400 mt-1 leading-relaxed group-hover:text-white transition-colors">
                                    {i % 2 === 0 ? "这视频太酷了！特效满分！🔥🔥" : "UP主高产似母猪，爱了爱了！建议再多出点这类教程。"}
                                </p>
                                <div className="flex items-center space-x-3 mt-1">
                                    <span className="text-[10px] text-gray-600 flex items-center hover:text-rose-400 cursor-pointer">
                                        <ThumbsUp className="w-3 h-3 mr-1" /> {Math.floor(Math.random() * 100)}
                                    </span>
                                    <span className="text-[10px] text-gray-600 hover:text-rose-400 cursor-pointer">回复</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Comment Input */}
                <div className="p-3 border-t border-white/10 bg-gray-900">
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="发一条友善的评论..." 
                            className="w-full bg-black/50 border border-white/10 rounded-full py-2 pl-4 pr-10 text-sm text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all"
                        />
                        <button className="absolute right-1 top-1 p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-full transition-colors">
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default VideoPlayerModal;