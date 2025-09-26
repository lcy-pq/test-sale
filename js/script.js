// 倒计时功能
function updateCountdown() {
    // 设置预售结束日期 (示例：30天后)
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 30);
    
    const now = new Date();
    const diff = endDate - now;
    
    // 计算天、时、分、秒
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // 更新页面元素
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// 每秒更新倒计时
setInterval(updateCountdown, 1000);
updateCountdown(); // 立即执行一次

// 按钮点击事件
document.addEventListener('DOMContentLoaded', function() {
    // CTA按钮点击事件
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            alert('感谢您的关注！预售即将开始，请稍候...');
        });
    }
    
    // 购买按钮点击事件
    const buyButtons = document.querySelectorAll('.buy-button');
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.closest('.product-card').querySelector('h3').textContent;
            alert(`您已预订"${product}"！我们将尽快与您联系。`);
        });
    });
    
    // 预售按钮点击事件
    const presaleButton = document.querySelector('.presale-button');
    if (presaleButton) {
        presaleButton.addEventListener('click', function() {
            alert('预售已开启！请填写您的联系信息，我们的客服将与您联系完成预订。');
        });
    }
    
    // 平滑滚动功能
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// 星空效果
document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.querySelector('.hero');
    
    // 创建星空粒子
    function createStars() {
        const starCount = 100;
        
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 3}s`;
            heroSection.appendChild(star);
        }
    }
    
    // 添加CSS样式用于星空效果
    const style = document.createElement('style');
    style.textContent = `
        .star {
            position: absolute;
            width: 2px;
            height: 2px;
            background-color: white;
            border-radius: 50%;
            animation: twinkle 2s infinite;
        }
        
        @keyframes twinkle {
            0% { opacity: 0.2; }
            50% { opacity: 1; }
            100% { opacity: 0.2; }
        }
    `;
    document.head.appendChild(style);
    
    createStars();
});