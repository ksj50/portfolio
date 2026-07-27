/**
 * ==========================================================================
 * 토스트 알림 컴포넌트 모듈 (Toast.js)
 * - 화면 하단에 팝업 알림 메시지를 생성하고 자동으로 사라지는 기능 제공
 * ==========================================================================
 */

/**
 * 토스트 메시지 팝업 출력 함수
 * @param {string} message - 출력할 메시지 문구
 * @param {string} [iconClass] - FontAwesome 아이콘 클래스
 */
export function showToastNotification(message, iconClass = 'fa-solid fa-circle-info') {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="${iconClass}" style="color:var(--cyan-primary)"></i> ${message}`;

  toastContainer.appendChild(toast);

  // 3.5초 후 부드럽게 사라지는 애니메이션
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
