/**
 * Admin Security Login & Real-Time Profile Editor Module
 */

import { showToast } from '../utils/toast.js';
import { isAdminLoggedIn, setAdminLoginState, saveProfileData } from '../utils/storage.js';

export function initAdminModal() {
  const adminModal = document.getElementById('adminModal');
  const openAdminBtn = document.getElementById('openAdminBtn');
  const openAdminFooterBtn = document.getElementById('openAdminFooterBtn');
  const closeAdminModal = document.getElementById('closeAdminModal');
  
  const adminLoginView = document.getElementById('adminLoginView');
  const adminEditView = document.getElementById('adminEditView');
  const submitAdminLogin = document.getElementById('submitAdminLogin');
  const adminPassword = document.getElementById('adminPassword');
  const adminLoginError = document.getElementById('adminLoginError');
  const saveAdminChanges = document.getElementById('saveAdminChanges');
  const logoutAdmin = document.getElementById('logoutAdmin');

  const editHeadline = document.getElementById('editHeadline');
  const editText = document.getElementById('editText');
  const editSkills = document.getElementById('editSkills');

  function openAdminModalHandler() {
    if (!adminModal) return;
    adminModal.classList.add('active');

    if (isAdminLoggedIn()) {
      showAdminEditView();
    } else {
      adminLoginView.style.display = 'block';
      adminEditView.style.display = 'none';
    }
  }

  openAdminBtn?.addEventListener('click', openAdminModalHandler);
  openAdminFooterBtn?.addEventListener('click', openAdminModalHandler);
  closeAdminModal?.addEventListener('click', () => adminModal?.classList.remove('active'));

  submitAdminLogin?.addEventListener('click', () => {
    const pwd = adminPassword.value.trim();
    if (pwd === 'admin123' || pwd === 'admin') {
      setAdminLoginState(true);
      showToast('🔑 관리자 로그인 성공! 자기를 직접 편집하실 수 있습니다.');
      showAdminEditView();
    } else {
      if (adminLoginError) adminLoginError.style.display = 'block';
    }
  });

  function showAdminEditView() {
    if (!adminLoginView || !adminEditView) return;
    adminLoginView.style.display = 'none';
    adminEditView.style.display = 'block';
    if (adminLoginError) adminLoginError.style.display = 'none';

    const currentHeadline = document.getElementById('aboutHeadlineDisplay')?.innerText || '';
    const currentText = document.getElementById('aboutTextDisplay')?.innerText || '';

    if (editHeadline) editHeadline.value = currentHeadline.replace(/^"|"$/g, '');
    if (editText) editText.value = currentText;
    if (editSkills) {
      editSkills.value = "3D 모델링 (CATIA / Inventor), 드론 프레임 설계 & 제어, 메카니즘 구조 분석, Vibe Coding (AI-Assisted Dev), Web App (HTML5 / JS / CSS)";
    }
  }

  saveAdminChanges?.addEventListener('click', () => {
    const newHeadline = editHeadline?.value.trim();
    const newText = editText?.value.trim();
    const newSkillsStr = editSkills?.value.trim();

    saveProfileData(newHeadline, newText, newSkillsStr);
    showToast('✨ 자기소개 내용이 성공적으로 수정 및 저장되었습니다!');
    adminModal?.classList.remove('active');
  });

  logoutAdmin?.addEventListener('click', () => {
    setAdminLoginState(false);
    showToast('🔒 관리자 로그아웃 되었습니다.');
    adminModal?.classList.remove('active');
  });
}
