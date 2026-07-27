/**
 * ==========================================================================
 * 재사용 가능한 배지 및 칩 태그 컴포넌트 모듈 (Badge.js)
 * - 프로젝트 분야별 배지 및 기술 스택 칩 태그 HTML 렌더링
 * ==========================================================================
 */

/**
 * 분야별 배지 HTML 문자열 생성 함수
 * @param {string} type - 배지 타입 (aero, mech, vibe, green 등)
 * @param {string} text - 라벨 문구
 * @returns {string} 배지 HTML 마크다운
 */
export function renderBadge(type, text) {
  const badgeClass = type ? `badge-${type}` : '';
  return `<span class="badge ${badgeClass}">${text}</span>`;
}

/**
 * 기술 스택 태그 컴포넌트 HTML 생성 함수
 * @param {string} skillName - 기술 이름
 * @param {string} [iconClass] - 아이콘 클래스
 * @returns {string} 태그 HTML
 */
export function renderSkillTag(skillName, iconClass = 'fa-solid fa-check') {
  return `<span class="tag"><i class="${iconClass}"></i> ${skillName}</span>`;
}

/**
 * 히어로 캐릭터 스킬 칩 HTML 생성 함수
 * @param {string} chipType - cyan, purple, blue, green
 * @param {string} icon - 아이콘 클래스
 * @param {string} label - 칩 이름
 * @returns {string} 스킬 칩 HTML
 */
export function renderChip(chipType, icon, label) {
  return `<span class="chip chip-${chipType}"><i class="${icon}"></i> ${label}</span>`;
}
