// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.height = '70px';
        nav.style.background = 'rgba(15, 40, 70, 0.98)';
    } else {
        nav.style.height = '80px';
        nav.style.background = 'rgba(23, 62, 104, 0.92)';
    }
});

// 悬停指示器增强效果
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        const indicator = this.querySelector('.hover-indicator');
        indicator.style.boxShadow = '0 0 20px rgba(100, 181, 246, 0.6)';
    });
    
    item.addEventListener('mouseleave', function() {
        const indicator = this.querySelector('.hover-indicator');
        indicator.style.boxShadow = 'inset 0 0 15px rgba(100, 181, 246, 0.3)';
    });
});