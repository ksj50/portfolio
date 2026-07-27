/**
 * ==========================================================================
 * 재사용 가능한 버튼 컴포넌트 모듈 (Button.js)
 * - 버튼 엘리먼트 동적 생성 및 아이콘/클래스 바인딩 기능 제공
 * ==========================================================================
 */

/**
 * 동적 버튼 템플릿 생성 함수
 * @param {Object} props - 버튼 속성
 * @param {string} props.text - 버튼 텍스트
 * @param {string} props.variant - 버튼 바리엔트 (primary, secondary, outline, sm, lg 등)
 * @param {string} [props.icon] - FontAwesome 아이콘 클래스 (예: 'fa-solid fa-rocket')
 * @param {string} [props.id] - ID값
 * @param {Function} [props.onClick] - 클릭 이벤트 믹스인
 * @returns {HTMLButtonElement} 생성된 버튼 DOM 엘리먼트
 */
export function createButton({ text, variant = 'primary', icon, id, onClick }) {
  const button = document.createElement('button');
  button.className = `btn btn-${variant}`;
  if (id) button.id = id;

  let contentHtml = '';
  if (icon) {
    contentHtml += `<i class="${icon}"></i> `;
  }
  contentHtml += text;
  button.innerHTML = contentHtml;

  if (typeof onClick === 'function') {
    button.addEventListener('click', onClick);
  }

  return button;
}
