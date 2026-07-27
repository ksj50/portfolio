/**
 * ==========================================================================
 * 프로젝트 및 타임라인 카드 컴포넌트 모듈 (Card.js)
 * - 프로젝트 갤러리 카드 및 타임라인 항목의 동적 HTML 생성/제어
 * ==========================================================================
 */

import { renderBadge } from './Badge.js';
import { projectData } from '../data/projectsData.js';

/**
 * 주요 작업물 갤러리 프로젝트 카드 단일 HTML 생성 함수
 * @param {Object} data - 프로젝트 데이터 객체
 * @param {string} data.id - 프로젝트 키 (p1, p2 등)
 * @param {string} data.title - 프로젝트 제목
 * @param {string} data.brief - 한 줄 요약
 * @param {string} data.year - 년도
 * @param {string} data.category - 분야 타입 (vibe, aero, mech)
 * @param {string} data.thumbIcon - 대표 아이콘
 * @param {string} data.techStack - 사용 기술 요약
 * @returns {string} 프로젝트 카드 HTML 마크다운
 */
export function renderProjectCard({ id, title, brief, year, category, thumbIcon, techStack }) {
  const badgeTypeMap = {
    vibe: 'vibe',
    aero: 'aero',
    mech: 'mech'
  };

  const badgeTextMap = {
    vibe: '웹 & 모바일 앱',
    aero: '드론 & 시스템',
    mech: '3D CAD / 기계'
  };

  return `
    <div class="project-card glass-panel" data-id="${id}">
      <div class="project-thumb thumb-${category}">
        <div class="thumb-overlay">
          <span class="btn-preview"><i class="fa-solid fa-magnifying-glass-plus"></i> 클릭하여 상세보기</span>
        </div>
        <i class="${thumbIcon} thumb-icon"></i>
      </div>
      <div class="project-info">
        <div class="project-meta">
          ${renderBadge(badgeTypeMap[category] || '', badgeTextMap[category] || category)}
          <span class="project-year">${year}</span>
        </div>
        <h3 class="project-title">${title}</h3>
        <p class="project-brief">${brief}</p>
        <div class="project-footer">
          <span class="tech-used">${techStack}</span>
          <span class="arrow-icon"><i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </div>
    </div>
  `;
}

/**
 * 전체 프로젝트 갤러리 그리드를 동적으로 렌더링하는 함수
 * @param {HTMLElement} containerEl - 프로젝트 그리드 컨테이너 엘리먼트
 */
export function renderProjectGallery(containerEl) {
  if (!containerEl) return;

  const categoryMap = {
    '바이브 코딩 & 웹/앱': 'vibe',
    '항공우주 & 드론': 'aero',
    '기계 & 3D CAD': 'mech',
    '항공우주 공학': 'aero'
  };

  const iconMap = {
    'vibe': 'fa-solid fa-laptop-code',
    'aero': 'fa-solid fa-drone',
    'mech': 'fa-solid fa-gear'
  };

  const cardsHtml = Object.keys(projectData).map(key => {
    const item = projectData[key];
    const cat = categoryMap[item.badge] || 'vibe';
    return renderProjectCard({
      id: key,
      title: item.title,
      brief: item.overview,
      year: '2024~2026',
      category: cat,
      thumbIcon: iconMap[cat] || 'fa-solid fa-microchip',
      techStack: item.tech.slice(0, 3).join(', ')
    });
  }).join('');

  containerEl.innerHTML = cardsHtml;
}
