import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const LinkGroup = ({ title, links }: { title: string; links: string[] }) => (
    <div className="flex flex-col space-y-4">
      <h3 className="text-sm font-bold text-white tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-purple-400">{title}</h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-gray-400 hover:text-rose-400 transition-colors text-sm hover:translate-x-1 transform block duration-200">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="bg-black/40 backdrop-blur-lg border-t border-white/5 mt-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <LinkGroup 
            title="关于我们 (About)" 
            links={['公司介绍', '加入我们', '联系方式', '媒体报道']} 
          />
          <LinkGroup 
            title="帮助中心 (Support)" 
            links={['常见问题', '服务条款', '隐私政策', '社区准则']} 
          />
          <LinkGroup 
            title="合作伙伴 (Partners)" 
            links={['广告合作', '开发者', '创作者基金', '开放平台']} 
          />
          <LinkGroup 
            title="关注我们 (Social)" 
            links={['微博', '微信', '抖音', 'Bilibili']} 
          />
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} ShortVid 短视频平台. 版权所有.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;