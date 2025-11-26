import React, { useState, useRef } from 'react';
import { X, Wand2, Upload as UploadIcon, Loader2, FileVideo, CheckCircle2, Trash2 } from 'lucide-react';
import { generateVideoMetadata } from '../services/geminiService';
import { Video } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (video: Video) => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  
  // File handling state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    // Check file type (basic check)
    if (!file.type.startsWith('video/')) {
        alert('请选择有效的视频文件');
        return;
    }

    setSelectedFile(file);
    
    // Auto-fill title if empty
    if (!title) {
      // Remove extension
      const fileName = file.name.replace(/\.[^/.]+$/, "");
      setTitle(fileName);
    }

    // Simulate upload progress
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10; // Fast simulation
      });
    }, 100);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleAIGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    const result = await generateVideoMetadata(prompt);
    setIsGenerating(false);

    if (result) {
      setTitle(result.title);
      setDescription(result.description);
      setTags(result.tags);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFile) return;

    // Create a Blob URL for the local file so it can be played
    const videoBlobUrl = URL.createObjectURL(selectedFile);

    const newVideo: Video = {
      id: Date.now().toString(),
      title: title || "未命名视频",
      // Use a cool abstract thumbnail for user uploads since we can't easily generate one
      thumbnail: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=640&q=80`,
      videoUrl: videoBlobUrl,
      views: '0次观看',
      date: '刚刚',
      duration: 'LIVE',
      author: {
        name: '你',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
      },
      category: 'my-works' // Assign to 'My Works' category
    };
    
    onUpload(newVideo);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setPrompt('');
    setTitle('');
    setDescription('');
    setTags([]);
    setSelectedFile(null);
    setUploadProgress(0);
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={onClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="relative inline-block align-bottom bg-gray-900/95 border border-white/10 rounded-2xl text-left overflow-hidden shadow-[0_0_50px_rgba(225,29,72,0.15)] transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
          
          {/* Header */}
          <div className="bg-gray-900/50 px-4 pt-5 pb-4 sm:p-6 sm:pb-4 border-b border-white/10">
            <div className="flex justify-between items-center">
              <h3 className="text-xl leading-6 font-bold text-white flex items-center gap-2" id="modal-title">
                <UploadIcon className="w-5 h-5 text-rose-500" />
                上传新视频 (Upload Video)
              </h3>
              <button onClick={onClose} className="text-gray-400 hover:text-white hover:bg-white/10 rounded-full p-1 focus:outline-none transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="px-4 py-5 sm:p-6 bg-gray-900/50 backdrop-blur-md">
            
            {/* File Upload Area */}
            <div 
                className={`mb-6 border-2 border-dashed rounded-xl p-6 transition-all duration-300 ${
                    isDragging 
                    ? 'border-rose-500 bg-rose-500/10 scale-[1.02]' 
                    : selectedFile 
                        ? 'border-green-500/50 bg-green-500/5' 
                        : 'border-white/20 hover:border-rose-500/50 hover:bg-white/5'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                {!selectedFile ? (
                    <div className="text-center cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                        <UploadIcon className="mx-auto h-12 w-12 text-gray-500 mb-3" />
                        <div className="text-sm text-gray-300">
                            <span className="font-bold text-rose-500 hover:text-rose-400">点击上传</span> 或拖拽文件至此处
                        </div>
                        <p className="text-xs text-gray-500 mt-2">支持 MP4, WebM, MOV, AVI, MKV 等多种格式</p>
                    </div>
                ) : (
                    <div className="relative flex items-center p-2">
                        <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-rose-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                            <FileVideo className="text-white w-6 h-6" />
                        </div>
                        <div className="ml-4 flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{selectedFile.name}</p>
                            <p className="text-xs text-gray-400">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                            {/* Progress Bar */}
                            <div className="w-full bg-gray-700 rounded-full h-1.5 mt-2 overflow-hidden">
                                <div 
                                    className="bg-gradient-to-r from-rose-500 to-green-500 h-1.5 rounded-full transition-all duration-300"
                                    style={{ width: `${uploadProgress}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className="ml-4">
                            {uploadProgress === 100 ? (
                                <button onClick={removeFile} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            ) : (
                                <span className="text-xs text-rose-400">{uploadProgress}%</span>
                            )}
                        </div>
                    </div>
                )}
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="video/mp4,video/webm,video/ogg,video/quicktime,video/x-msvideo,video/x-matroska,video/*"
                    onChange={handleFileSelect}
                />
            </div>

            {/* AI Assistant Section */}
            <div className="mb-6 bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-xl p-4 border border-white/10 shadow-inner">
              <label className="block text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-purple-400 mb-2 flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-rose-400" />
                AI 创意助手 (AI Magic)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  className="flex-1 bg-black/40 border border-white/10 text-white rounded-lg px-3 py-2 placeholder-gray-500 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none text-sm transition-all"
                  placeholder="描述你的视频内容..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleAIGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-white/10 hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : "生成"}
                </button>
              </div>
            </div>

            <form id="upload-form" onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">
                  标题 (Title)
                </label>
                <input
                  type="text"
                  id="title"
                  required
                  className="block w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="视频标题"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">
                  描述 (Description)
                </label>
                <textarea
                  id="description"
                  rows={3}
                  className="block w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all resize-none"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="添加一些描述..."
                />
              </div>

              {tags.length > 0 && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                   <label className="block text-sm font-medium text-gray-400 mb-2">推荐标签</label>
                   <div className="flex flex-wrap gap-2">
                     {tags.map((tag, index) => (
                       <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                         #{tag}
                       </span>
                     ))}
                   </div>
                </div>
              )}
            </form>
          </div>

          {/* Footer */}
          <div className="bg-gray-900/80 px-4 py-4 sm:px-6 sm:flex sm:flex-row-reverse border-t border-white/10">
            <button
              type="submit"
              form="upload-form"
              disabled={!selectedFile || uploadProgress < 100}
              className={`w-full inline-flex justify-center items-center rounded-lg shadow-lg px-6 py-2.5 text-base font-medium text-white sm:ml-3 sm:w-auto sm:text-sm transition-all transform hover:scale-105 ${
                  !selectedFile || uploadProgress < 100
                  ? 'bg-gray-700 cursor-not-allowed opacity-50' 
                  : 'bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 shadow-rose-500/25'
              }`}
            >
              {uploadProgress < 100 && selectedFile ? '上传中...' : '发布视频'}
              {uploadProgress === 100 && <CheckCircle2 className="w-4 h-4 ml-2" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full inline-flex justify-center rounded-lg border border-white/10 px-4 py-2.5 bg-white/5 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;