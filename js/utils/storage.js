/**
 * LocalStorage & SessionStorage Manager Utility
 * - 프로필 정보, 작업물(프로젝트) CRUD 데이터, 관리자 비밀번호 로컬스토리지 보관 및 동기화
 */

export const initialProjectsData = {
  p1: {
    id: 'p1',
    category: 'vibe',
    badge: '바이브 코딩 & 웹/앱',
    title: '융합형 하이테크 포트폴리오 웹사이트 & 앱',
    period: '2026.04 ~ 현재',
    overview: 'AI 조력 바이브 코딩(Vibe Coding) 기술을 활용하여 항공우주/기계 전공 프로젝트와 3D 모델링, 드론 시스템을 반응형 웹 및 앱 형태로 일목요연하게 구현한 통합 포트폴리오 프로젝트입니다.',
    roles: [
      '기획 및 PRD 작성 (포트폴리오 전문 기획 가이드 준수)',
      '하이테크 퓨처리스틱 다크 UI/UX 테마 및 Glassmorphism 디자인 시스템 설계',
      '나만 편집 가능한 관리자(Admin) 실시간 프로필 수정 기능 개발 (LocalStorage 연동)',
      '20-30대 사기업 면접관 맞춤형 이력서 다운로드 및 문의하기 폼 구축'
    ],
    tech: ['HTML5', 'CSS3 (Vanilla)', 'JavaScript (ES6 Modules)', 'Vibe Coding', 'Vercel Ready'],
    liveUrl: 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
  },
  p2: {
    id: 'p2',
    category: 'aero',
    badge: '항공우주 & 드론',
    title: '자율비행 소형 쿼드콥터 드론 프레임 설계 및 제어',
    period: '2025.09 ~ 2025.12',
    overview: '카본 파이버 및 3D 프린팅 융합 소재를 기반으로 경량 드론 프레임을 정밀 모델링하고, 아두이노/웹 모듈을 연동하여 지상통제시스템(GCS) 모바일 인터페이스 프로토타입을 제작한 프로젝트입니다.',
    roles: [
      'CATIA 기반 쿼드콥터 프레임 구조 설계 및 공력/진동 안정성 해석',
      '3D 프린터를 활용한 커스텀 마운트 및 모듈 하우징 출력',
      '웹 기반 무선 통신(WebSockets/Serial) 기반 드론 센서 데이터 모니터링 인터페이스 설계'
    ],
    tech: ['CATIA V5', '3D Printing', 'Arduino', 'WebSockets', 'Drone Hardware'],
    liveUrl: 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
  },
  p3: {
    id: 'p3',
    category: 'mech',
    badge: '기계 & 3D CAD',
    title: '정밀 감속 유성기어박스 3D CAD 모델링',
    period: '2025.03 ~ 2025.06',
    overview: '고토크 전동 모터와 결합되는 2단 유성기어(Planetary Gear) 감속기를 정밀 3D CAD로 설계하고 치형 간섭 및 간이 응력 해석을 진행한 기계공학 핵심 프로젝트입니다.',
    roles: [
      'Inventor 기반 유성기어 치형 피치 및 잇수 계산 정밀 모델링',
      '동력 전달 효율 측정을 위한 감속비(1:16) 계산 및 공차 체크',
      '3D 렌더링 샷 제작 및 조립 튜토리얼 분해도(Explosion View) 작성'
    ],
    tech: ['Autodesk Inventor', 'Mechanism Design', '3D Rendering', 'Stress Analysis'],
    liveUrl: 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
  },
  p4: {
    id: 'p4',
    category: 'aero',
    badge: '항공우주 공학',
    title: '모형 로켓 공기역학 핑거 핀(Fin) 형상 최적화',
    period: '2024.09 ~ 2024.12',
    overview: '공기역학적 쇄풍 효과 및 앙각(AoA)에 따른 하중을 최소화하는 로켓 핀 형상을 설계하고 시뮬레이션 데이터를 해석한 프로젝트입니다.',
    roles: [
      'OpenRocket 및 CFD 프로그램을 활용한 로켓 공력계수(Cd, Cl) 측정',
      '다양한 Fin 형상(Trapezoidal vs Elliptical)에 따른 비행 안정도 비교 연구',
      '풍동 실험 데이터 정리를 통한 최적 마운팅 위치 선정'
    ],
    tech: ['Aerodynamics', 'CFD Basics', 'OpenRocket', '3D Modeling'],
    liveUrl: 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
  }
};

// --------------------------------------------------------------------------
// 1. 프로필 (About Me) 로컬스토리지 관리
// --------------------------------------------------------------------------
export function loadProfileData() {
  const savedHeadline = localStorage.getItem('portfolio_headline');
  const savedText = localStorage.getItem('portfolio_text');
  const savedSkills = localStorage.getItem('portfolio_skills');

  if (savedHeadline) {
    const headlineEl = document.getElementById('aboutHeadlineDisplay');
    if (headlineEl) headlineEl.innerText = `"${savedHeadline}"`;
  }
  if (savedText) {
    const textEl = document.getElementById('aboutTextDisplay');
    if (textEl) textEl.innerText = savedText;
  }
  if (savedSkills) {
    try {
      const tagsArr = JSON.parse(savedSkills);
      const tagsContainer = document.getElementById('skillsTagsContainer');
      if (tagsContainer && Array.isArray(tagsArr)) {
        tagsContainer.innerHTML = '';
        tagsArr.forEach(st => {
          const span = document.createElement('span');
          span.className = 'tag';
          span.innerHTML = `<i class="fa-solid fa-check"></i> ${st}`;
          tagsContainer.appendChild(span);
        });
      }
    } catch (e) {
      console.error('Failed to parse saved skills tags:', e);
    }
  }
}

export function saveProfileData(headline, text, skillsStr) {
  if (headline) {
    const headlineEl = document.getElementById('aboutHeadlineDisplay');
    if (headlineEl) headlineEl.innerText = `"${headline}"`;
    localStorage.setItem('portfolio_headline', headline);
  }
  if (text) {
    const textEl = document.getElementById('aboutTextDisplay');
    if (textEl) textEl.innerText = text;
    localStorage.setItem('portfolio_text', text);
  }
  if (skillsStr) {
    const tagsContainer = document.getElementById('skillsTagsContainer');
    const tagsArr = skillsStr.split(',').map(s => s.trim()).filter(Boolean);
    if (tagsContainer) {
      tagsContainer.innerHTML = '';
      tagsArr.forEach(st => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.innerHTML = `<i class="fa-solid fa-check"></i> ${st}`;
        tagsContainer.appendChild(span);
      });
    }
    localStorage.setItem('portfolio_skills', JSON.stringify(tagsArr));
  }
}

// --------------------------------------------------------------------------
// 2. 작업물 (Projects) CRUD 로컬스토리지 관리
// --------------------------------------------------------------------------
export function getProjectsData() {
  const saved = localStorage.getItem('portfolio_projects');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse projects data from LocalStorage:', e);
    }
  }
  // 기본값 보관
  localStorage.setItem('portfolio_projects', JSON.stringify(initialProjectsData));
  return { ...initialProjectsData };
}

export function saveProjectsData(projectsObject) {
  localStorage.setItem('portfolio_projects', JSON.stringify(projectsObject));
}

export function addOrUpdateProject(projectObj) {
  const projects = getProjectsData();
  const id = projectObj.id || `p_${Date.now()}`;
  projectObj.id = id;
  projects[id] = projectObj;
  saveProjectsData(projects);
  return id;
}

export function deleteProject(id) {
  const projects = getProjectsData();
  if (projects[id]) {
    delete projects[id];
    saveProjectsData(projects);
    return true;
  }
  return false;
}

// --------------------------------------------------------------------------
// 3. 관리자 보안 및 비밀번호 관리
// --------------------------------------------------------------------------
export function getAdminPassword() {
  return localStorage.getItem('portfolio_admin_password') || 'admin123';
}

export function setAdminPassword(newPassword) {
  localStorage.setItem('portfolio_admin_password', newPassword);
}

export function isAdminLoggedIn() {
  return sessionStorage.getItem('isAdminLoggedIn') === 'true';
}

export function setAdminLoginState(isLoggedIn) {
  if (isLoggedIn) {
    sessionStorage.setItem('isAdminLoggedIn', 'true');
  } else {
    sessionStorage.removeItem('isAdminLoggedIn');
  }
}

// --------------------------------------------------------------------------
// 4. 데이터 초기화 (Reset)
// --------------------------------------------------------------------------
export function resetAllDataToDefault() {
  localStorage.removeItem('portfolio_headline');
  localStorage.removeItem('portfolio_text');
  localStorage.removeItem('portfolio_skills');
  localStorage.setItem('portfolio_projects', JSON.stringify(initialProjectsData));
  localStorage.removeItem('portfolio_admin_password');
}
