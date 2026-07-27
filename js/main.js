/**
 * ==========================================================================
 * 포트폴리오 메인 애플리케이션 진입점 (main.js)
 * - 각 독립 컴포넌트 및 기능 모듈 통합 조율
 * ==========================================================================
 */

import { loadProfileData } from './utils/storage.js';
import { initThemeSwitcher } from './components/Navbar.js';
import { renderProjectGallery } from './components/Card.js';
import { initTimelineFilter } from './modules/timeline.js';
import { initProjectModal } from './modules/projectModal.js';
import { initAdminModal } from './modules/adminModal.js';
import { initContactForm } from './modules/contactForm.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. LocalStorage에서 저장된 프로필 데이터 로드
  loadProfileData();

  // 2. 다크/라이트 듀얼 테마 스위처 컴포넌트 초기화
  initThemeSwitcher();

  // 3. 주요 작업물 프로젝트 갤러리 동적 컴포넌트 렌더링
  const projectGrid = document.querySelector('.project-grid');
  if (projectGrid) {
    renderProjectGallery(projectGrid);
  }

  // 4. UI 및 기능별 모듈 초기화
  initTimelineFilter();
  initProjectModal();
  initAdminModal();
  initContactForm();

  console.log('🚀 시니어 프론트엔드 동적 컴포넌트 포트폴리오 레이아웃 구동 완료.');
});
