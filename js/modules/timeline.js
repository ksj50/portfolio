/**
 * Timeline Filter & Dynamic Rendering Module
 */

import { getProjectsData } from '../utils/storage.js';

export function renderTimeline(containerEl) {
  if (!containerEl) {
    containerEl = document.querySelector('.timeline-container');
  }
  if (!containerEl) return;

  const projectsData = getProjectsData();
  const iconMap = {
    'vibe': 'fa-solid fa-code',
    'aero': 'fa-solid fa-drone',
    'mech': 'fa-solid fa-gear'
  };

  const badgeClassMap = {
    'vibe': 'badge-vibe',
    'aero': 'badge-aero',
    'mech': 'badge-mech'
  };

  const badgeTextMap = {
    'vibe': '바이브 코딩 & 웹/앱',
    'aero': '항공우주 & 드론',
    'mech': '기계 & 3D 모델링'
  };

  let html = '<div class="timeline-line"></div>';

  Object.keys(projectsData).forEach(key => {
    const item = projectsData[key];
    const cat = item.category || 'vibe';
    const icon = iconMap[cat] || 'fa-solid fa-rocket';
    const badgeClass = badgeClassMap[cat] || 'badge-tech';
    const badgeText = item.badge || badgeTextMap[cat] || '프로젝트';
    const period = item.period || '2024 ~ 현재';
    const liveUrl = item.liveUrl || 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11';

    html += `
      <div class="timeline-item" data-category="${cat}">
        <div class="timeline-dot"><i class="${icon}"></i></div>
        <div class="timeline-content glass-panel">
          <div class="timeline-date">${period}</div>
          <div class="timeline-tags">
            <span class="badge ${badgeClass}">${badgeText}</span>
          </div>
          <h3 class="timeline-title">${item.title}</h3>
          <p class="timeline-desc">${item.overview}</p>
          <div class="timeline-actions">
            <button class="btn btn-sm btn-primary open-modal-btn" data-id="${item.id || key}">
              <i class="fa-solid fa-eye"></i> 자세히 보기 (Modal)
            </button>
            ${liveUrl ? `
            <a href="${liveUrl}" target="_blank" class="btn btn-sm btn-outline">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo / Link
            </a>` : ''}
          </div>
        </div>
      </div>
    `;
  });

  containerEl.innerHTML = html;
  initTimelineFilter();
}

export function initTimelineFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      timelineItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
          item.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}
