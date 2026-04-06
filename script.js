// 薛之谦主题网站 - 互动效果

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 30px rgba(102, 126, 234, 0.5)';
    } else {
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    }
});

// 薛之谦经典段子库
const jokes = [
    "我真的是太难了...难道你们不觉得吗？😂",
    "有时候觉得自己像个段子手，有时候又觉得像个歌手...其实我都不是，我只是个谦谦君子！😝",
    "我这人吧，唱歌的时候像段子手，说段子的时候像歌手...反正都不正经！🤣",
    "你们知道为什么我的歌都那么深情吗？因为我把所有搞笑细胞都用在综艺上了！😆",
    "我发现一个秘密：认真唱歌的时候，大家说我搞笑；搞笑的时候，大家说我深情...我太难了！😅",
    "其实我想做一个安静的美男子，但是...我的嘴巴不同意！🎭"
];

// 薛之谦歌曲库
const songs = [
    "《演员》 - 该配合你演出的我演视而不见 🎵",
    "《认真的雪》 - 认真的雪，认真地下 ❄️",
    "《丑八怪》 - 我选择爱你或是很爱你 💕",
    "《动物世界》 - 探讨人性的深度之作 🎭",
    "《怪咖》 - 你就这样闯进我的世界 🌟"
];

// 播放音乐功能
function playMusic() {
    const randomSong = songs[Math.floor(Math.random() * songs.length)];
    
    // 创建音乐播放提示
    const musicToast = document.createElement('div');
    musicToast.className = 'music-toast';
    musicToast.innerHTML = `
        <div class="toast-content">
            <div class="music-icon">🎵</div>
            <div class="music-info">
                <h4>正在播放</h4>
                <p>${randomSong}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(musicToast);
    
    setTimeout(() => {
        musicToast.style.animation = 'slideOut 0.5s ease-out forwards';
        setTimeout(() => musicToast.remove(), 500);
    }, 3500);
}

// 讲段子功能
function tellJoke() {
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    
    // 创建段子弹窗
    const jokeModal = document.createElement('div');
    jokeModal.className = 'joke-modal';
    jokeModal.innerHTML = `
        <div class="joke-modal-content">
            <span class="close-btn" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <div class="joke-icon-big">😂</div>
            <h3>薛之谦说：</h3>
            <p class="joke-text">${randomJoke}</p>
            <button class="btn-more-joke" onclick="tellJoke(); this.parentElement.parentElement.remove()">再来一个！</button>
        </div>
    `;
    
    document.body.appendChild(jokeModal);
}

// 显示段子卡片内容
function showJoke(element, index) {
    const jokeText = element.querySelector('.joke-preview');
    const currentJoke = jokes[index % jokes.length];
    
    if (jokeText.textContent === '点击查看段子') {
        jokeText.textContent = currentJoke;
        element.style.background = 'rgba(255, 230, 109, 0.2)';
        element.style.transform = 'scale(1.05)';
    } else {
        jokeText.textContent = '点击查看段子';
        element.style.background = 'rgba(255, 255, 255, 0.05)';
        element.style.transform = 'scale(1)';
    }
}

// 滚动动画观察器
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察所有需要动画的元素
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.timeline-item, .joke-card, .gallery-item, .stat-item'
    );
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = `opacity 0.8s ease-out ${index * 0.1}s, transform 0.8s ease-out ${index * 0.1}s`;
        observer.observe(el);
    });
    
    // 创建欢迎提示
    setTimeout(() => {
        const welcomeToast = document.createElement('div');
        welcomeToast.className = 'welcome-toast';
        welcomeToast.innerHTML = `
            <div class="welcome-content">
                <h3>🎉 欢迎来到薛之谦的世界！</h3>
                <p>点击按钮听歌或者听段子吧！</p>
            </div>
        `;
        document.body.appendChild(welcomeToast);
        
        setTimeout(() => {
            welcomeToast.style.animation = 'fadeOut 0.5s ease-out forwards';
            setTimeout(() => welcomeToast.remove(), 500);
        }, 4000);
    }, 1000);
});

// 相册项点击效果
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        // 创建全屏查看
        const fullscreen = document.createElement('div');
        fullscreen.className = 'fullscreen-modal';
        fullscreen.innerHTML = `
            <div class="fullscreen-content">
                <span class="close-fullscreen" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <div class="fullscreen-image" style="${this.style.cssText}"></div>
                <p class="fullscreen-caption">${this.querySelector('.gallery-overlay p').textContent}</p>
            </div>
        `;
        document.body.appendChild(fullscreen);
    });
});

// 添加样式到页面
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    /* 音乐播放提示 */
    .music-toast {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 1.5rem 2rem;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(102, 126, 234, 0.5);
        z-index: 10000;
        animation: slideIn 0.5s ease-out;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(400px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(400px);
        }
    }
    
    .toast-content {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        color: white;
    }
    
    .music-icon {
        font-size: 3rem;
        animation: spin 2s linear infinite;
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .music-info h4 {
        font-size: 1.2rem;
        margin-bottom: 0.5rem;
    }
    
    .music-info p {
        font-size: 1rem;
        opacity: 0.9;
    }
    
    /* 段子弹窗 */
    .joke-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .joke-modal-content {
        background: linear-gradient(135deg, #ff6b6b 0%, #feca57 100%);
        padding: 3rem;
        border-radius: 25px;
        max-width: 600px;
        text-align: center;
        position: relative;
        box-shadow: 0 20px 60px rgba(255, 107, 107, 0.5);
        animation: popIn 0.5s ease-out;
    }
    
    @keyframes popIn {
        from {
            opacity: 0;
            transform: scale(0.5) rotate(-10deg);
        }
        to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
        }
    }
    
    .close-btn {
        position: absolute;
        top: 1rem;
        right: 1.5rem;
        font-size: 3rem;
        font-weight: bold;
        color: white;
        cursor: pointer;
        line-height: 1;
        transition: transform 0.3s;
    }
    
    .close-btn:hover {
        transform: rotate(90deg) scale(1.2);
    }
    
    .joke-icon-big {
        font-size: 5rem;
        margin-bottom: 1.5rem;
        animation: wiggle 1s ease-in-out infinite;
    }
    
    .joke-modal-content h3 {
        font-size: 2rem;
        color: white;
        margin-bottom: 1.5rem;
    }
    
    .joke-text {
        font-size: 1.5rem;
        color: white;
        line-height: 2;
        margin-bottom: 2rem;
    }
    
    .btn-more-joke {
        padding: 1rem 2.5rem;
        font-size: 1.2rem;
        background: white;
        color: #ff6b6b;
        border: none;
        border-radius: 50px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.3s;
    }
    
    .btn-more-joke:hover {
        transform: translateY(-5px) scale(1.05);
        box-shadow: 0 10px 30px rgba(255, 255, 255, 0.5);
    }
    
    /* 欢迎提示 */
    .welcome-toast {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
        padding: 2.5rem 3.5rem;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(78, 205, 196, 0.5);
        z-index: 10000;
        animation: zoomIn 0.5s ease-out;
        text-align: center;
    }
    
    @keyframes zoomIn {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
    
    .welcome-content h3 {
        font-size: 2rem;
        color: white;
        margin-bottom: 1rem;
    }
    
    .welcome-content p {
        font-size: 1.3rem;
        color: rgba(255, 255, 255, 0.9);
    }
    
    /* 全屏图片查看 */
    .fullscreen-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    }
    
    .fullscreen-content {
        max-width: 90%;
        max-height: 90%;
        position: relative;
    }
    
    .close-fullscreen {
        position: absolute;
        top: -50px;
        right: 0;
        font-size: 3rem;
        color: white;
        cursor: pointer;
        z-index: 1;
        transition: transform 0.3s;
    }
    
    .close-fullscreen:hover {
        transform: rotate(90deg) scale(1.2);
    }
    
    .fullscreen-image {
        width: 800px;
        height: 800px;
        background-size: cover !important;
        background-position: center !important;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(102, 126, 234, 0.5);
    }
    
    .fullscreen-caption {
        text-align: center;
        font-size: 2rem;
        color: white;
        margin-top: 2rem;
        font-weight: 700;
    }
    
    @media (max-width: 768px) {
        .fullscreen-image {
            width: 90vw;
            height: 90vw;
        }
    }
`;
document.head.appendChild(dynamicStyles);

// 滚动进度条
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 4px;
    background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
    z-index: 10001;
    transition: width 0.1s ease-out;
    box-shadow: 0 0 15px rgba(102, 126, 234, 0.8);
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// 控制台彩蛋
console.log('%c🎤 薛之谦官方网站', 'color: #667eea; font-size: 32px; font-weight: bold; text-shadow: 2px 2px 4px rgba(102, 126, 234, 0.5);');
console.log('%c认真的歌手 | 不正经的段子手', 'color: #ff6b6b; font-size: 18px; font-weight: bold;');
console.log('%c😂 来都来了，点个按钮听歌或听段子吧！', 'color: #4ecdc4; font-size: 14px;');

console.log('✨ 网站已加载完成！');
