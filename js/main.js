// 等待页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 获取导航切换按钮和导航链接容器
  const toggleBtn = document.getElementById('navbarToggle');
  const navbarLinks = document.getElementById('navbarLinks');

  // 为切换按钮添加点击事件
  toggleBtn.addEventListener('click', function() {
    // 切换导航链接的显示/隐藏（通过切换show类）
    navbarLinks.classList.toggle('show');
    // 切换按钮图标（菜单/关闭）
    toggleBtn.textContent = navbarLinks.classList.contains('show') ? '✕' : '☰';
  });

  // 可选：点击导航链接后，自动收起移动端导航（提升体验）
  const navLinks = document.querySelectorAll('.navbar-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (navbarLinks.classList.contains('show')) {
        navbarLinks.classList.remove('show');
        toggleBtn.textContent = '☰';
      }
    });
  });
});