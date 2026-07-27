/**
 * ==========================================================================
 * 포트폴리오 메인 애플리케이션 진입점 (main.js)
 * - 각 독립 컴포넌트 및 기능 모듈 통합 조율 (LocalStorage 동적 연동)
 * ==========================================================================
 */

import { loadProfileData } from './utils/storage.js';
import { initThemeSwitcher } from './components/Navbar.js';
import { renderProjectGallery } from './components/Card.js';
import { renderTimeline } from './modules/timeline.js';
import { initProjectModal } from './modules/projectModal.js';
import { initAdminModal } from './modules/adminModal.js';
import { initContactForm } from './modules/contactForm.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. LocalStorage에서 저장된 프로필 데이터 로드
  loadProfileData();

  // 2. 다크/라이트 듀얼 테마 스위처 컴포넌트 초기화
  initThemeSwitcher();

  // 3. 주요 작업물 프로젝트 갤러리 동적 렌더링 (LocalStorage 연동)
  const projectGrid = document.querySelector('.project-grid');
  if (projectGrid) {
    renderProjectGallery(projectGrid);
  }

  // 4. 연도별 프로젝트/활동 타임라인 동적 렌더링 (LocalStorage 연동)
  const timelineContainer = document.querySelector('.timeline-container');
  if (timelineContainer) {
    renderTimeline(timelineContainer);
  }

  // 5. UI 및 기능별 모듈 초기화
  initProjectModal();
  initAdminModal();
  initContactForm();

  console.log('🚀 LocalStorage 연동 관리자 대시보드 및 포트폴리오 웹 구동 완료.');
});
