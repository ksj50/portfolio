/**
 * ==========================================================================
 * 프로젝트 상세 모달 바인딩 모듈 (projectModal.js)
 * - 프로젝트 카드 클릭 시 세부 팝업 오픈 및 이벤트 연결
 * ==========================================================================
 */

import { showProjectDetailModal, closeModal } from '../components/Modal.js';

/**
 * 프로젝트 모달 이벤트 초기화 함수
 */
export function initProjectModal() {
  const projectModal = document.getElementById('projectModal');
  const closeProjectModalBtn = document.getElementById('closeProjectModal');
  const closeProjectModalBtn2 = document.getElementById('closeProjectModalBtn');

  // 프로젝트 카드 및 자세히 보기 버튼 클릭 시 모달 열기
  document.addEventListener('click', (e) => {
    const triggerBtn = e.target.closest('.open-modal-btn') || e.target.closest('.project-card');
    if (triggerBtn) {
      const pid = triggerBtn.dataset.id || 'p1';
      showProjectDetailModal(pid);
    }
  });

  // 닫기 버튼 클릭 시 모달 닫기
  [closeProjectModalBtn, closeProjectModalBtn2].forEach(btn => {
    btn?.addEventListener('click', () => closeModal(projectModal));
  });

  // 배경 백드롭 클릭 시 모달 닫기
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });
}
