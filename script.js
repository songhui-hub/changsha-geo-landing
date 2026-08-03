// 模态框控制
const modal = document.getElementById('wechatModal');
const modalOpenBtns = document.querySelectorAll('[data-modal-open]');
const modalCloseBtns = document.querySelectorAll('[data-modal-close]');

// 打开模态框
modalOpenBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

// 关闭模态框
modalCloseBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// 点击遮罩关闭
modal.querySelector('.modal-overlay').addEventListener('click', () => {
  modal.classList.remove('active');
  document.body.style.overflow = '';
});

// 复制微信号
const copyBtn = document.querySelector('[data-copy]');
copyBtn.addEventListener('click', async () => {
  const text = copyBtn.getAttribute('data-copy');

  try {
    await navigator.clipboard.writeText(text);
    const originalText = copyBtn.textContent;
    copyBtn.textContent = '已复制';
    copyBtn.classList.add('copied');

    setTimeout(() => {
      copyBtn.textContent = originalText;
      copyBtn.classList.remove('copied');
    }, 2000);
  } catch (err) {
    // 降级方案：创建临时输入框
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);

    const originalText = copyBtn.textContent;
    copyBtn.textContent = '已复制';
    copyBtn.classList.add('copied');

    setTimeout(() => {
      copyBtn.textContent = originalText;
      copyBtn.classList.remove('copied');
    }, 2000);
  }
});

// 平滑滚动（兼容性处理）
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '#top') {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// 滚动动画（简化版）
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// 观察所有 reveal 元素
document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(el => {
    observer.observe(el);
  });
});

// FAQ 展开/收起状态持久化（可选）
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', (e) => {
    if (e.target.open) {
      // 可以在这里添加分析代码，追踪用户最关心的问题
      console.log('用户打开了问题:', e.target.querySelector('h3').textContent);
    }
  });
});