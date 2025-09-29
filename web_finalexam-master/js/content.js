// 获取所有导航项和内容区块
const navLinks = document.querySelectorAll('.sidebar a');
const sections = document.querySelectorAll('section');

// 滚动事件处理函数：判断当前显示的区块，切换导航激活状态
function handleScroll() {
  let currentSection = ''; // 存储当前显示的区块ID

  // 遍历所有内容区块，判断是否在「视口可见区域」
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    // 当区块顶部距离视口顶部 < 200px 时，认为是「当前显示区块」
    if (sectionTop < 200 && sectionTop >= 0) {
      currentSection = section.getAttribute('id');
    }
  });

  // 遍历导航项，切换激活状态
  navLinks.forEach(link => {
    link.classList.remove('active'); // 移除所有激活状态
    // 若导航项的href与当前区块ID匹配，添加激活状态
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// 页面初始化时，执行一次滚动处理（确保默认选中第一个区块）
handleScroll();

// 监听页面滚动事件，实时更新导航激活状态
// （可选：用debounce优化性能，避免滚动时频繁触发）
window.addEventListener('scroll', handleScroll);


// 性能优化：滚动事件防抖（可选）
function debounce(func, delay) {
  let timeout;
  return function() {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, arguments), delay);
  };
}
window.addEventListener('scroll', debounce(handleScroll, 100));
