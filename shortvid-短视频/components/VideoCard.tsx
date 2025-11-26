import React from 'react';
import { Play } from 'lucide-react';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
  onClick: (video: Video) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div 
      onClick={() => onClick(video)}
      className="group flex flex-col bg-gray-900/60 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:shadow-[0_0_30px_rgba(244,63,94,0.2)] hover:border-rose-500/50 transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
        
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-500 ease-out bg-rose-600/90 backdrop-blur-sm p-4 rounded-full shadow-[0_0_20px_rgba(225,29,72,0.6)]">
                 <Play className="w-8 h-8 text-white fill-current ml-1" />
            </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm text-rose-400 font-bold text-xs px-2 py-1 rounded border border-white/10">
          {video.duration}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-4 flex-grow">
        <div className="flex space-x-3">
          <img
            src={video.author.avatar}
            alt={video.author.name}
            className="h-10 w-10 rounded-full object-cover border-2 border-gray-700 group-hover:border-rose-500 transition-colors flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold text-gray-100 line-clamp-2 leading-snug group-hover:text-rose-400 transition-colors">
              {video.title}
            </h3>
            <div className="mt-2 flex items-center text-sm text-gray-400">
              <span className="font-medium hover:text-white truncate transition-colors">
                {video.author.name}
              </span>
            </div>
            <div className="flex items-center text-xs text-gray-500 mt-1 space-x-2">
              <span className="bg-white/5 px-2 py-0.5 rounded text-gray-400">{video.views}</span>
              <span className="text-gray-600">•</span>
              <span>{video.date}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;