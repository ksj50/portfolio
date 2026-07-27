/**
 * ==========================================================================
 * 토스트 알림 공통 유틸리티 (toast.js)
 * - 재사용 가능한 Toast 컴포넌트 호출 매핑
 * ==========================================================================
 */

import { showToastNotification } from '../components/Toast.js';

/**
 * 공통 토스트 출력 함수
 * @param {string} message - 토스트 문구
 */
export function showToast(message) {
  showToastNotification(message);
}
