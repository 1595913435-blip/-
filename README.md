<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>短视频平台</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f8f9fa;
            color: #333;
            line-height: 1.6;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 15px;
        }
        
        /* 导航栏样式 */
        header {
            background-color: #fff;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            position: sticky;
            top: 0;
            z-index: 100;
        }
        
        .navbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 0;
        }
        
        .logo {
            font-size: 24px;
            font-weight: 700;
            color: #ff0050;
            text-decoration: none;
            display: flex;
            align-items: center;
        }
        
        .logo i {
            margin-right: 8px;
        }
        
        .search-bar {
            flex: 1;
            max-width: 500px;
            margin: 0 20px;
        }
        
        .search-bar input {
            width: 100%;
            padding: 10px 15px;
            border-radius: 30px;
            border: 1px solid #ddd;
            outline: none;
            font-size: 16px;
        }
        
        .nav-icons {
            display: flex;
            gap: 20px;
        }
        
        .nav-icons a {
            color: #555;
            font-size: 20px;
            text-decoration: none;
            transition: color 0.3s;
        }
        
        .nav-icons a:hover {
            color: #ff0050;
        }
        
        /* 主要内容区域 */
        .main-content {
            display: flex;
            margin-top: 20px;
            gap: 20px;
        }
        
        /* 视频播放器区域 */
        .video-player {
            flex: 2;
            background-color: #fff;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
            overflow: hidden;
        }
        
        .video-container {
            position: relative;
            width: 100%;
            padding-top: 56.25%; /* 16:9 宽高比 */
            background-color: #000;
        }
        
        .video-container video {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .video-info {
            padding: 15px;
        }
        
        .video-title {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 10px;
        }
        
        .video-stats {
            display: flex;
            justify-content: space-between;
            color: #666;
            font-size: 14px;
            margin-bottom: 15px;
        }
        
        .video-actions {
            display: flex;
            gap: 15px;
            border-top: 1px solid #eee;
            padding-top: 15px;
        }
        
        .action-btn {
            display: flex;
            flex-direction: column;
            align-items: center;
            background: none;
            border: none;
            color: #666;
            cursor: pointer;
            transition: color 0.3s;
        }
        
        .action-btn i {
            font-size: 20px;
            margin-bottom: 5px;
        }
        
        .action-btn:hover {
            color: #ff0050;
        }
        
        .action-btn.active {
            color: #ff0050;
        }
        
        /* 视频推荐列表 */
        .video-list {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .video-card {
            display: flex;
            background-color: #fff;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
            overflow: hidden;
            cursor: pointer;
            transition: transform 0.3s;
        }
        
        .video-card:hover {
            transform: translateY(-5px);
        }
        
        .card-thumbnail {
            width: 120px;
            height: 80px;
            object-fit: cover;
        }
        
        .card-info {
            padding: 10px;
            flex: 1;
        }
        
        .card-title {
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 5px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }
        
        .card-author {
            font-size: 12px;
            color: #666;
        }
        
        /* 底部导航 */
        .bottom-nav {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background-color: #fff;
            display: flex;
            justify-content: space-around;
            padding: 10px 0;
            box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
            z-index: 100;
        }
        
        .nav-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            color: #666;
            text-decoration: none;
            font-size: 12px;
        }
        
        .nav-item i {
            font-size: 20px;
            margin-bottom: 3px;
        }
        
        .nav-item.active {
            color: #ff0050;
        }
        
        /* 响应式设计 */
        @media (max-width: 768px) {
            .main-content {
                flex-direction: column;
            }
            
            .search-bar {
                display: none;
            }
            
            .nav-icons {
                gap: 15px;
            }
        }
    </style>
</head>
<body>
    <!-- 顶部导航栏 -->
    <header>
        <div class="container">
            <div class="navbar">
                <a href="#" class="logo">
                    <i class="fas fa-play-circle"></i>
                    ShortVideo
                </a>
                <div class="search-bar">
                    <input type="text" placeholder="搜索视频、用户或标签...">
                </div>
                <div class="nav-icons">
                    <a href="#"><i class="fas fa-home"></i></a>
                    <a href="#"><i class="fas fa-compass"></i></a>
                    <a href="#"><i class="fas fa-plus-square"></i></a>
                    <a href="#"><i class="fas fa-bell"></i></a>
                    <a href="#"><i class="fas fa-user"></i></a>
                </div>
            </div>
        </div>
    </header>
    
    <!-- 主要内容区域 -->
    <div class="container">
        <div class="main-content">
            <!-- 视频播放器区域 -->
            <div class="video-player">
                <div class="video-container">
                    <video id="mainVideo" controls>
                        <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4">
                        您的浏览器不支持视频播放。
                    </video>
                </div>
                <div class="video-info">
                    <h2 class="video-title">可爱猫咪的搞笑瞬间合集</h2>
                    <div class="video-stats">
                        <span>@猫咪爱好者</span>
                        <span>12.5万次观看 · 3小时前</span>
                    </div>
                    <p>看看这些可爱的猫咪们如何用它们搞笑的动作和表情征服互联网！</p>
                    <div class="video-actions">
                        <button class="action-btn active">
                            <i class="fas fa-heart"></i>
                            <span>12.5万</span>
                        </button>
                        <button class="action-btn">
                            <i class="fas fa-comment"></i>
                            <span>3,456</span>
                        </button>
                        <button class="action-btn">
                            <i class="fas fa-share"></i>
                            <span>分享</span>
                        </button>
                        <button class="action-btn">
                            <i class="fas fa-bookmark"></i>
                            <span>收藏</span>
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- 视频推荐列表 -->
            <div class="video-list">
                <div class="video-card">
                    <img src="https://picsum.photos/120/80?random=1" alt="视频缩略图" class="card-thumbnail">
                    <div class="card-info">
                        <h3 class="card-title">狗狗的搞笑日常</h3>
                        <p class="card-author">@宠物达人</p>
                    </div>
                </div>
                <div class="video-card">
                    <img src="https://picsum.photos/120/80?random=2" alt="视频缩略图" class="card-thumbnail">
                    <div class="card-info">
                        <h3 class="card-title">5分钟学会制作美味蛋糕</h3>
                        <p class="card-author">@美食家小美</p>
                    </div>
                </div>
                <div class="video-card">
                    <img src="https://picsum.photos/120/80?random=3" alt="视频缩略图" class="card-thumbnail">
                    <div class="card-info">
                        <h3 class="card-title">旅行Vlog：探索神秘岛屿</h3>
                        <p class="card-author">@旅行者阿明</p>
                    </div>
                </div>
                <div class="video-card">
                    <img src="https://picsum.photos/120/80?random=4" alt="视频缩略图" class="card-thumbnail">
                    <div class="card-info">
                        <h3 class="card-title">健身达人分享每日训练</h3>
                        <p class="card-author">@健身教练Mike</p>
                    </div>
                </div>
                <div class="video-card">
                    <img src="https://picsum.photos/120/80?random=5" alt="视频缩略图" class="card-thumbnail">
                    <div class="card-info">
                        <h3 class="card-title">搞笑配音：当动物会说话</h3>
                        <p class="card-author">@配音大师</p>
                    </div>
                </div>
                <div class="video-card">
                    <img src="https://picsum.photos/120/80?random=6" alt="视频缩略图" class="card-thumbnail">
                    <div class="card-info">
                        <h3 class="card-title">DIY手工制作：创意家居装饰</h3>
                        <p class="card-author">@手工达人</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- 底部导航 -->
    <div class="bottom-nav">
        <a href="#" class="nav-item active">
            <i class="fas fa-home"></i>
            <span>首页</span>
        </a>
        <a href="#" class="nav-item">
            <i class="fas fa-compass"></i>
            <span>发现</span>
        </a>
        <a href="#" class="nav-item">
            <i class="fas fa-plus-square"></i>
            <span>发布</span>
        </a>
        <a href="#" class="nav-item">
            <i class="fas fa-comment"></i>
            <span>消息</span>
        </a>
        <a href="#" class="nav-item">
            <i class="fas fa-user"></i>
            <span>我</span>
        </a>
    </div>
    
    <script>
        // 简单的交互功能
        document.addEventListener('DOMContentLoaded', function() {
            // 点赞功能
            const likeBtn = document.querySelector('.action-btn');
            likeBtn.addEventListener('click', function() {
                this.classList.toggle('active');
                if (this.classList.contains('active')) {
                    this.querySelector('span').textContent = '12.6万';
                } else {
                    this.querySelector('span').textContent = '12.5万';
                }
            });
            
            // 视频卡片点击事件
            const videoCards = document.querySelectorAll('.video-card');
            videoCards.forEach(card => {
                card.addEventListener('click', function() {
                    // 在实际应用中，这里会加载新的视频
                    alert('加载新视频: ' + this.querySelector('.card-title').textContent);
                });
            });
        });
    </script>
</body>
</html>
