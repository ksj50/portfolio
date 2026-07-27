/**
 * Contact Form & Resume Download Handler Module
 */

import { showToast } from '../utils/toast.js';

export function initContactForm() {
  const resumeBtns = [
    document.getElementById('downloadResumeBtn'),
    document.getElementById('contactDownloadResume')
  ];

  resumeBtns.forEach(btn => {
    btn?.addEventListener('click', () => {
      showToast('📄 홍길동_이력서_항공우주_바이브코딩.pdf 다운로드를 시작합니다.');
    });
  });

  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const senderName = document.getElementById('senderName')?.value || '방문자';
    showToast(`✉️ ${senderName}님, 메시지가 홍길동 님에게 성공적으로 전송되었습니다!`);
    contactForm.reset();
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('.demo-toast-btn')) {
      e.preventDefault();
      showToast('🚀 실체화된 프로토타입 시연 링크로 이동 중입니다.');
    }
  });
}
