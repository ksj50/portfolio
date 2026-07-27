/**
 * ==========================================================================
 * 내비게이션 바 및 테마 스위처 컴포넌트 모듈 (Navbar.js)
 * - 상단 GNB 내비게이션 및 다크/라이트 테마 토글 제어
 * ==========================================================================
 */

import { showToastNotification } from './Toast.js';

/**
 * 다크/라이트 듀얼 테마 스위처 초기화 함수
 */
export function initThemeSwitcher() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (!themeToggleBtn) return;

  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(themeToggleBtn, savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio_theme', newTheme);
    updateThemeIcon(themeToggleBtn, newTheme);
    
    showToastNotification(`🎨 ${newTheme === 'dark' ? '다크 모드' : '라이트 모드'}로 테마가 변경되었습니다.`);
  });
}

/**
 * 테마 버튼 아이콘 변경 도우미 함수
 * @param {HTMLElement} btnEl - 버튼 엘리먼트
 * @param {string} theme - 'dark' | 'light'
 */
function updateThemeIcon(btnEl, theme) {
  btnEl.innerHTML = theme === 'dark'
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}
