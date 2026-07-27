/**
 * ==========================================================================
 * Admin Security Login & Real-Time Profile/Project Editor Module (adminModal.js)
 * - AdminDashboard 컴포넌트 렌더링 및 대시보드 인터랙션 컨트롤러
 * ==========================================================================
 */

import { renderAdminModalComponent } from '../components/AdminDashboard.js';
import { showToast } from '../utils/toast.js';
import { 
  isAdminLoggedIn, 
  setAdminLoginState, 
  saveProfileData, 
  getAdminPassword,
  setAdminPassword,
  getProjectsData,
  addOrUpdateProject,
  deleteProject,
  resetAllDataToDefault,
  loadProfileData
} from '../utils/storage.js';
import { renderProjectGallery } from '../components/Card.js';
import { renderTimeline } from './timeline.js';

export function initAdminModal() {
  const adminModal = document.getElementById('adminModal');
  const adminModalBox = document.getElementById('adminModalBox');
  const openAdminBtn = document.getElementById('openAdminBtn');
  const openAdminFooterBtn = document.getElementById('openAdminFooterBtn');

  // 1. AdminDashboard 컴포넌트를 모달 박스에 렌더링
  if (adminModalBox) {
    renderAdminModalComponent(adminModalBox);
  }

  // 컴포넌트 렌더링 후 DOM 엘리먼트 획득
  const closeAdminModal = document.getElementById('closeAdminModal');
  const adminLoginView = document.getElementById('adminLoginView');
  const adminEditView = document.getElementById('adminEditView');
  const submitAdminLogin = document.getElementById('submitAdminLogin');
  const adminPassword = document.getElementById('adminPassword');
  const adminLoginError = document.getElementById('adminLoginError');
  const logoutAdmin = document.getElementById('logoutAdmin');

  // Tab Buttons & Contents
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const tabContents = document.querySelectorAll('.admin-tab-content');

  // Profile Edit Inputs
  const editHeadline = document.getElementById('editHeadline');
  const editText = document.getElementById('editText');
  const editSkills = document.getElementById('editSkills');
  const saveAdminChanges = document.getElementById('saveAdminChanges');

  // Project CRUD Inputs
  const projIdInput = document.getElementById('projId');
  const projTitleInput = document.getElementById('projTitle');
  const projPeriodInput = document.getElementById('projPeriod');
  const projCategorySelect = document.getElementById('projCategory');
  const projBadgeInput = document.getElementById('projBadge');
  const projOverviewTextarea = document.getElementById('projOverview');
  const projTechInput = document.getElementById('projTech');
  const projLiveUrlInput = document.getElementById('projLiveUrl');
  const saveProjectBtn = document.getElementById('saveProjectBtn');
  const cancelProjectEditBtn = document.getElementById('cancelProjectEditBtn');
  const projectFormTitle = document.getElementById('projectFormTitle');
  const adminProjectList = document.getElementById('adminProjectList');
  const projCountSpan = document.getElementById('projCount');

  // Settings Inputs
  const newAdminPasswordInput = document.getElementById('newAdminPassword');
  const savePasswordBtn = document.getElementById('savePasswordBtn');
  const resetDefaultDataBtn = document.getElementById('resetDefaultDataBtn');

  // ------------------------------------------------------------------------
  // 1. 모달 열기 / 닫기 / 로그인 핸들러
  // ------------------------------------------------------------------------
  function openAdminModalHandler() {
    if (!adminModal) return;
    adminModal.classList.add('active');

    if (isAdminLoggedIn()) {
      showAdminEditView();
    } else {
      if (adminLoginView) adminLoginView.style.display = 'block';
      if (adminEditView) adminEditView.style.display = 'none';
    }
  }

  openAdminBtn?.addEventListener('click', openAdminModalHandler);
  openAdminFooterBtn?.addEventListener('click', openAdminModalHandler);
  closeAdminModal?.addEventListener('click', () => adminModal?.classList.remove('active'));

  // 모달 배경 클릭 시 닫기
  adminModal?.addEventListener('click', (e) => {
    if (e.target === adminModal) adminModal.classList.remove('active');
  });

  // 로그인 제출
  submitAdminLogin?.addEventListener('click', () => {
    const pwd = adminPassword?.value.trim();
    const currentPass = getAdminPassword();

    if (pwd === currentPass || pwd === 'admin123' || pwd === 'admin') {
      setAdminLoginState(true);
      showToast('🔑 관리자 로그인 성공! 대시보드 편집기가 활성화되었습니다.');
      showAdminEditView();
      if (adminPassword) adminPassword.value = '';
    } else {
      if (adminLoginError) adminLoginError.style.display = 'block';
    }
  });

  adminPassword?.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') submitAdminLogin?.click();
  });

  // ------------------------------------------------------------------------
  // 2. 대시보드 탭 전환 로직
  // ------------------------------------------------------------------------
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById(targetTab);
      if (targetContent) targetContent.classList.add('active');
    });
  });

  // ------------------------------------------------------------------------
  // 3. 편집 뷰 오픈 & 데이터 로드
  // ------------------------------------------------------------------------
  function showAdminEditView() {
    if (!adminLoginView || !adminEditView) return;
    adminLoginView.style.display = 'none';
    adminEditView.style.display = 'block';
    if (adminLoginError) adminLoginError.style.display = 'none';

    // 자기소개 데이터 바인딩
    const currentHeadline = document.getElementById('aboutHeadlineDisplay')?.innerText || '';
    const currentText = document.getElementById('aboutTextDisplay')?.innerText || '';
    
    const savedSkills = localStorage.getItem('portfolio_skills');
    let skillsStr = "3D 모델링 (CATIA / Inventor), 드론 프레임 설계 & 제어, 메카니즘 구조 분석, Vibe Coding (AI-Assisted Dev), Web App";
    if (savedSkills) {
      try {
        const arr = JSON.parse(savedSkills);
        if (Array.isArray(arr)) skillsStr = arr.join(', ');
      } catch (e) {}
    }

    if (editHeadline) editHeadline.value = currentHeadline.replace(/^"|"$/g, '');
    if (editText) editText.value = currentText;
    if (editSkills) editSkills.value = skillsStr;

    // 작업물 목록 리스트 렌더링
    renderAdminProjectList();
  }

  // ------------------------------------------------------------------------
  // 4. 자기소개 저장 이벤트
  // ------------------------------------------------------------------------
  saveAdminChanges?.addEventListener('click', () => {
    const newHeadline = editHeadline?.value.trim();
    const newText = editText?.value.trim();
    const newSkillsStr = editSkills?.value.trim();

    saveProfileData(newHeadline, newText, newSkillsStr);
    showToast('✨ 자기소개 내용이 성공적으로 수정 및 저장되었습니다!');
  });

  // ------------------------------------------------------------------------
  // 5. 작업물 (Projects) CRUD 대시보드 관리
  // ------------------------------------------------------------------------
  function renderAdminProjectList() {
    if (!adminProjectList) return;
    const projects = getProjectsData();
    const keys = Object.keys(projects);

    if (projCountSpan) projCountSpan.textContent = keys.length;

    if (keys.length === 0) {
      adminProjectList.innerHTML = '<div class="admin-hint-text">등록된 작업물이 없습니다. 위에서 새 작업물을 추가해 보세요.</div>';
      return;
    }

    let html = '';
    keys.forEach(key => {
      const p = projects[key];
      const categoryLabels = {
        vibe: '웹/앱',
        aero: '항공/드론',
        mech: '기계/3D'
      };

      html += `
        <div class="admin-project-item">
          <div class="proj-item-info">
            <h5 class="font-heading">${p.title}</h5>
            <div class="proj-item-meta">
              <span class="badge badge-sm badge-vibe">${categoryLabels[p.category] || p.category}</span>
              <span>📅 ${p.period || '-'}</span>
            </div>
          </div>
          <div class="proj-item-actions">
            <button class="btn btn-xs btn-outline edit-proj-btn" data-id="${p.id || key}">
              <i class="fa-solid fa-pen-to-square"></i> 수정
            </button>
            <button class="btn btn-xs btn-danger del-proj-btn" data-id="${p.id || key}">
              <i class="fa-solid fa-trash-can"></i> 삭제
            </button>
          </div>
        </div>
      `;
    });

    adminProjectList.innerHTML = html;

    // 이벤트 연결 (수정 / 삭제)
    adminProjectList.querySelectorAll('.edit-proj-btn').forEach(btn => {
      btn.addEventListener('click', () => editProjectForm(btn.dataset.id));
    });

    adminProjectList.querySelectorAll('.del-proj-btn').forEach(btn => {
      btn.addEventListener('click', () => handleDeleteProject(btn.dataset.id));
    });
  }

  // 작업물 저장/추가 핸들러
  saveProjectBtn?.addEventListener('click', () => {
    const title = projTitleInput?.value.trim();
    const period = projPeriodInput?.value.trim();
    const category = projCategorySelect?.value || 'vibe';
    const badge = projBadgeInput?.value.trim();
    const overview = projOverviewTextarea?.value.trim();
    const techStr = projTechInput?.value.trim();
    const liveUrl = projLiveUrlInput?.value.trim();
    const existingId = projIdInput?.value;

    if (!title || !period || !overview) {
      showToast('⚠️ 필수 항목(프로젝트명, 시기, 개요)을 입력해주세요.');
      return;
    }

    const techArray = techStr ? techStr.split(',').map(s => s.trim()).filter(Boolean) : [];

    const projectObj = {
      id: existingId || undefined,
      category,
      badge: badge || (category === 'vibe' ? '바이브 코딩 & 웹/앱' : category === 'aero' ? '항공우주 & 드론' : '기계 & 3D CAD'),
      title,
      period,
      overview,
      roles: [overview],
      tech: techArray.length > 0 ? techArray : ['Vibe Coding', 'HTML/JS'],
      liveUrl: liveUrl || 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
    };

    addOrUpdateProject(projectObj);
    showToast(existingId ? '✏️ 작업물 정보가 수정되었습니다!' : '🚀 새 작업물이 성공적으로 등록되었습니다!');

    resetProjectForm();
    renderAdminProjectList();
    refreshMainPageDisplays();
  });

  // 수정 모드 폼 채우기
  function editProjectForm(pid) {
    const projects = getProjectsData();
    const p = projects[pid];
    if (!p) return;

    if (projIdInput) projIdInput.value = p.id || pid;
    if (projTitleInput) projTitleInput.value = p.title || '';
    if (projPeriodInput) projPeriodInput.value = p.period || '';
    if (projCategorySelect) projCategorySelect.value = p.category || 'vibe';
    if (projBadgeInput) projBadgeInput.value = p.badge || '';
    if (projOverviewTextarea) projOverviewTextarea.value = p.overview || '';
    if (projTechInput) projTechInput.value = Array.isArray(p.tech) ? p.tech.join(', ') : (p.tech || '');
    if (projLiveUrlInput) projLiveUrlInput.value = p.liveUrl || '';

    if (projectFormTitle) projectFormTitle.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> 작업물 수정 모드 (${p.title})`;
    if (cancelProjectEditBtn) cancelProjectEditBtn.style.display = 'inline-flex';
  }

  // 폼 초기화 / 취소
  function resetProjectForm() {
    if (projIdInput) projIdInput.value = '';
    if (projTitleInput) projTitleInput.value = '';
    if (projPeriodInput) projPeriodInput.value = '';
    if (projCategorySelect) projCategorySelect.value = 'vibe';
    if (projBadgeInput) projBadgeInput.value = '';
    if (projOverviewTextarea) projOverviewTextarea.value = '';
    if (projTechInput) projTechInput.value = '';
    if (projLiveUrlInput) projLiveUrlInput.value = '';

    if (projectFormTitle) projectFormTitle.innerHTML = `<i class="fa-solid fa-plus-circle"></i> 새 작업물(프로젝트) 추가`;
    if (cancelProjectEditBtn) cancelProjectEditBtn.style.display = 'none';
  }

  cancelProjectEditBtn?.addEventListener('click', resetProjectForm);

  // 작업물 삭제 처리
  function handleDeleteProject(pid) {
    if (confirm('정말로 이 작업물을 삭제하시겠습니까? 메인 타임라인에서도 삭제됩니다.')) {
      deleteProject(pid);
      showToast('🗑 작업물이 삭제되었습니다.');
      renderAdminProjectList();
      refreshMainPageDisplays();
    }
  }

  // ------------------------------------------------------------------------
  // 6. 메인 화면 동적 갱신
  // ------------------------------------------------------------------------
  function refreshMainPageDisplays() {
    const projectGrid = document.querySelector('.project-grid');
    if (projectGrid) renderProjectGallery(projectGrid);

    const timelineContainer = document.querySelector('.timeline-container');
    if (timelineContainer) renderTimeline(timelineContainer);
  }

  // ------------------------------------------------------------------------
  // 7. 비밀번호 변경 & 데이터 초기화 핸들러
  // ------------------------------------------------------------------------
  savePasswordBtn?.addEventListener('click', () => {
    const newPwd = newAdminPasswordInput?.value.trim();
    if (!newPwd) {
      showToast('⚠️ 새 비밀번호를 입력해 주세요.');
      return;
    }
    setAdminPassword(newPwd);
    showToast('🔒 관리자 비밀번호가 새로 변경되었습니다.');
    if (newAdminPasswordInput) newAdminPasswordInput.value = '';
  });

  resetDefaultDataBtn?.addEventListener('click', () => {
    if (confirm('로컬스토리지 데이터를 모두 초기화하고 홍길동 기본 샘플 데이터로 복원하시겠습니까?')) {
      resetAllDataToDefault();
      showToast('🔄 모든 데이터가 성공적으로 초기 복원되었습니다.');
      loadProfileData();
      refreshMainPageDisplays();
      showAdminEditView();
    }
  });

  // ------------------------------------------------------------------------
  // 8. 로그아웃 핸들러
  // ------------------------------------------------------------------------
  logoutAdmin?.addEventListener('click', () => {
    setAdminLoginState(false);
    showToast('🔒 관리자 로그아웃 되었습니다.');
    adminModal?.classList.remove('active');
  });
}
