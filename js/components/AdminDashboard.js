/**
 * ==========================================================================
 * 관리자 대시보드 모듈 컴포넌트 (AdminDashboard.js)
 * - design.md 가이드 준수 (Space Grotesk, Glassmorphism, 44px Controls, Neon Cyan Accent)
 * - 로그인 뷰 및 3대 대시보드 탭 (자기소개, 작업물 CRUD, 설정) 마크업 생성
 * ==========================================================================
 */

/**
 * Admin Security Login View Template
 */
export function renderAdminLoginTemplate() {
  return `
    <div id="adminLoginView" class="admin-view-panel">
      <div class="modal-header">
        <span class="badge badge-vibe"><i class="fa-solid fa-shield-halved"></i> ADMIN SECURITY</span>
        <h2 class="modal-title font-heading">관리자 대시보드 로그인</h2>
      </div>
      <div class="modal-body">
        <p class="admin-hint-text">
          홍길동 본인 전용 포트폴리오 관리자 페이지입니다.<br>
          비밀번호를 입력하시면 자기소개글 및 작업물(프로젝트/타임라인)을 자유롭게 관리하실 수 있습니다.
        </p>
        <div class="form-group">
          <label for="adminPassword"><i class="fa-solid fa-key"></i> 관리자 비밀번호</label>
          <input type="password" id="adminPassword" class="form-control" placeholder="비밀번호 입력 (기본값: admin123)">
          <span class="password-hint">💡 테스트용 초기 비밀번호: <code>admin123</code></span>
        </div>
        <div id="adminLoginError" class="error-msg" style="display:none;">비밀번호가 일치하지 않습니다.</div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-primary btn-full" id="submitAdminLogin">
          <i class="fa-solid fa-right-to-bracket"></i> 로그인 및 대시보드 열기
        </button>
      </div>
    </div>
  `;
}

/**
 * Admin Dashboard View Template (After Login)
 */
export function renderAdminDashboardTemplate() {
  return `
    <div id="adminEditView" class="admin-view-panel" style="display: none;">
      <div class="modal-header">
        <div class="header-status">
          <span class="badge badge-green"><i class="fa-solid fa-user-gear"></i> EDIT MODE ACTIVE</span>
          <span class="storage-notice"><i class="fa-solid fa-database"></i> LocalStorage 연동중</span>
        </div>
        <h2 class="modal-title font-heading">포트폴리오 관리자 대시보드</h2>
      </div>

      <!-- Dashboard Navigation Tabs -->
      <div class="admin-tab-nav">
        <button class="admin-tab-btn active" data-tab="tabProfile">
          <i class="fa-solid fa-id-card"></i> 자기소개 수정
        </button>
        <button class="admin-tab-btn" data-tab="tabProjects">
          <i class="fa-solid fa-folder-plus"></i> 작업물 관리 (CRUD)
        </button>
        <button class="admin-tab-btn" data-tab="tabSettings">
          <i class="fa-solid fa-sliders"></i> 설정 및 비밀번호
        </button>
      </div>

      <div class="modal-body admin-tab-content-wrapper">
        
        <!-- TAB 1: Profile & About Edit -->
        <div class="admin-tab-content active" id="tabProfile">
          <div class="form-group">
            <label for="editHeadline"><i class="fa-solid fa-heading"></i> 대표 타이틀 문구</label>
            <input type="text" id="editHeadline" class="form-control" placeholder="예: 항공우주공학의 정밀함과 바이브 코딩의 실행력...">
          </div>
          <div class="form-group">
            <label for="editText"><i class="fa-solid fa-align-left"></i> 본문 자기소개 내용</label>
            <textarea id="editText" class="form-control" rows="5" placeholder="자기소개 본문을 입력하세요..."></textarea>
          </div>
          <div class="form-group">
            <label for="editSkills"><i class="fa-solid fa-tags"></i> 핵심 역량 스킬 태그 (쉼표로 구분)</label>
            <input type="text" id="editSkills" class="form-control" placeholder="3D 모델링, 드론 제어, Vibe Coding...">
          </div>
          <div class="tab-actions">
            <button class="btn btn-primary" id="saveAdminChanges">
              <i class="fa-solid fa-floppy-disk"></i> 자기소개 즉시 저장
            </button>
          </div>
        </div>

        <!-- TAB 2: Projects & Timeline CRUD -->
        <div class="admin-tab-content" id="tabProjects">
          <div class="admin-project-editor glass-panel">
            <h3 class="editor-sub-title font-heading" id="projectFormTitle">
              <i class="fa-solid fa-plus-circle"></i> 새 작업물(프로젝트) 추가
            </h3>
            <input type="hidden" id="projId">
            
            <div class="form-row">
              <div class="form-col">
                <label for="projTitle"><i class="fa-solid fa-cube"></i> 프로젝트명 *</label>
                <input type="text" id="projTitle" class="form-control" placeholder="예: 소형 드론 자율제어 앱">
              </div>
              <div class="form-col">
                <label for="projPeriod"><i class="fa-solid fa-calendar"></i> 시기/기간 *</label>
                <input type="text" id="projPeriod" class="form-control" placeholder="예: 2026.05 ~ 2026.07">
              </div>
            </div>

            <div class="form-row">
              <div class="form-col">
                <label for="projCategory"><i class="fa-solid fa-layer-group"></i> 카테고리 *</label>
                <select id="projCategory" class="form-control">
                  <option value="vibe">💻 바이브 코딩 (웹/앱)</option>
                  <option value="aero">🚀 항공우주 & 드론</option>
                  <option value="mech">🛠 기계 & 3D 모델링</option>
                </select>
              </div>
              <div class="form-col">
                <label for="projBadge"><i class="fa-solid fa-tag"></i> 배지 이름</label>
                <input type="text" id="projBadge" class="form-control" placeholder="예: 바이브 코딩 & 웹/앱">
              </div>
            </div>

            <div class="form-group">
              <label for="projOverview"><i class="fa-solid fa-file-lines"></i> 프로젝트 개요 / 설명 *</label>
              <textarea id="projOverview" class="form-control" rows="3" placeholder="프로젝트 목적, 역할, 성과 등을 입력하세요."></textarea>
            </div>

            <div class="form-row">
              <div class="form-col">
                <label for="projTech"><i class="fa-solid fa-code"></i> 사용 기술 (쉼표 구분)</label>
                <input type="text" id="projTech" class="form-control" placeholder="HTML5, JS, CATIA, Arduino...">
              </div>
              <div class="form-col">
                <label for="projLiveUrl"><i class="fa-solid fa-link"></i> 시연 / 배포 URL</label>
                <input type="text" id="projLiveUrl" class="form-control" placeholder="https://...">
              </div>
            </div>

            <div class="form-actions">
              <button class="btn btn-primary" id="saveProjectBtn">
                <i class="fa-solid fa-check"></i> 작업물 저장하기
              </button>
              <button class="btn btn-outline" id="cancelProjectEditBtn" style="display: none;">
                <i class="fa-solid fa-xmark"></i> 수정 취소
              </button>
            </div>
          </div>

          <div class="admin-project-list-wrapper">
            <h4 class="list-heading font-heading">
              <i class="fa-solid fa-list-check"></i> 등록된 작업물 목록 (<span id="projCount">0</span>개)
            </h4>
            <div id="adminProjectList" class="admin-project-list">
              <!-- JS Dynamic List Items -->
            </div>
          </div>
        </div>

        <!-- TAB 3: Settings & Password -->
        <div class="admin-tab-content" id="tabSettings">
          <div class="settings-box glass-panel">
            <h4 class="font-heading"><i class="fa-solid fa-key"></i> 관리자 비밀번호 변경</h4>
            <p class="setting-desc">관리자 로그인 시 사용할 비밀번호를 변경할 수 있습니다.</p>
            <div class="form-group">
              <label for="newAdminPassword">새 비밀번호 입력</label>
              <input type="password" id="newAdminPassword" class="form-control" placeholder="새로운 비밀번호">
            </div>
            <button class="btn btn-secondary" id="savePasswordBtn">
              <i class="fa-solid fa-shield"></i> 비밀번호 변경 적용
            </button>
          </div>

          <div class="settings-box glass-panel hazard-zone">
            <h4 class="font-heading"><i class="fa-solid fa-rotate-left"></i> 기본 데이터 초기화 (Reset)</h4>
            <p class="setting-desc">로컬 스토리지에 저장된 데이터를 삭제하고 초기 샘플 홍길동 포트폴리오 데이터로 복원합니다.</p>
            <button class="btn btn-danger" id="resetDefaultDataBtn">
              <i class="fa-solid fa-triangle-exclamation"></i> 기본 데이터로 즉시 리셋
            </button>
          </div>
        </div>

      </div>

      <div class="modal-footer">
        <button class="btn btn-outline" id="logoutAdmin">
          <i class="fa-solid fa-right-from-bracket"></i> 관리자 로그아웃
        </button>
      </div>
    </div>
  `;
}

/**
 * Render complete Admin Modal Box Component into a container
 * @param {HTMLElement} containerEl - Modal Box Element
 */
export function renderAdminModalComponent(containerEl) {
  if (!containerEl) return;
  containerEl.innerHTML = `
    <button class="modal-close" id="closeAdminModal">&times;</button>
    ${renderAdminLoginTemplate()}
    ${renderAdminDashboardTemplate()}
  `;
}
