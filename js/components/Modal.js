/**
 * ==========================================================================
 * 모달 및 팝업 컴포넌트 모듈 (Modal.js)
 * - 프로젝트 상세 모달 및 관리자 로그인/편집 모달 오버레이 제어
 * ==========================================================================
 */

import { getProjectsData } from '../utils/storage.js';

/**
 * 모달 컴포넌트 열기 함수
 * @param {HTMLElement} modalEl - 모달 엘리먼트
 */
export function openModal(modalEl) {
  if (modalEl) {
    modalEl.classList.add('active');
  }
}

/**
 * 모달 컴포넌트 닫기 함수
 * @param {HTMLElement} modalEl - 모달 엘리먼트
 */
export function closeModal(modalEl) {
  if (modalEl) {
    modalEl.classList.remove('active');
  }
}

/**
 * 프로젝트 상세 모달 내용 바인딩 및 열기 함수
 * @param {string} pid - 프로젝트 ID (p1, p2 등)
 */
export function showProjectDetailModal(pid) {
  const projectModal = document.getElementById('projectModal');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalOverview = document.getElementById('modalOverview');
  const modalRoleList = document.getElementById('modalRoleList');
  const modalTechTags = document.getElementById('modalTechTags');
  const modalLiveBtn = document.getElementById('modalLiveBtn');

  const projectsData = getProjectsData();
  const data = projectsData[pid] || Object.values(projectsData)[0] || {
    badge: '프로젝트',
    title: '프로젝트 상세 정보',
    overview: '상세 정보가 없습니다.',
    roles: [],
    tech: [],
    liveUrl: '#'
  };

  if (!projectModal) return;

  if (modalBadge) modalBadge.textContent = data.badge || '프로젝트';
  if (modalTitle) modalTitle.textContent = data.title;
  if (modalOverview) modalOverview.textContent = data.overview;

  if (modalRoleList) {
    modalRoleList.innerHTML = '';
    const roles = Array.isArray(data.roles) && data.roles.length > 0 
      ? data.roles 
      : (data.overview ? [data.overview] : ['주요 역할 및 성과 작성됨']);
    
    roles.forEach(role => {
      const li = document.createElement('li');
      li.textContent = role;
      modalRoleList.appendChild(li);
    });
  }

  if (modalTechTags) {
    modalTechTags.innerHTML = '';
    const techArr = Array.isArray(data.tech) 
      ? data.tech 
      : (typeof data.tech === 'string' ? data.tech.split(',').map(s => s.trim()) : []);

    techArr.forEach(t => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      modalTechTags.appendChild(span);
    });
  }

  // 시연/배포 링크 버튼 URL 바인딩
  if (modalLiveBtn) {
    modalLiveBtn.href = data.liveUrl || 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11';
    modalLiveBtn.setAttribute('target', '_blank');
  }

  openModal(projectModal);
}
