/* ==========================================================================
   Portfolio Interactive JavaScript - For Hong Gil-Dong
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Project Detailed Data Store
  const projectData = {
    p1: {
      badge: '바이브 코딩 & 웹/앱',
      title: '융합형 하이테크 포트폴리오 웹사이트 & 앱',
      overview: 'AI 조력 바이브 코딩(Vibe Coding) 기술을 활용하여 항공우주/기계 전공 프로젝트와 3D 모델링, 드론 시스템을 반응형 웹 및 앱 형태로 일목요연하게 구현한 통합 포트폴리오 프로젝트입니다.',
      roles: [
        '기획 및 PRD 작성 (포트폴리오 전문 기획 가이드 준수)',
        '하이테크 퓨처리스틱 다크 UI/UX 테마 및 Glassmorphism 디자인 시스템 설계',
        '나만 편집 가능한 관리자(Admin) 실시간 프로필 수정 기능 개발 (LocalStorage 연동)',
        '20-30대 사기업 면접관 맞춤형 이력서 다운로드 및 문의하기 폼 구축'
      ],
      tech: ['HTML5', 'CSS3 (Vanilla)', 'JavaScript (ES6)', 'Vibe Coding', 'Vercel Ready'],
      liveUrl: '#'
    },
    p2: {
      badge: '항공우주 & 드론',
      title: '자율비행 소형 쿼드콥터 드론 프레임 설계 및 제어',
      overview: '카본 파이버 및 3D 프린팅 융합 소재를 기반으로 경량 드론 프레임을 정밀 모델링하고, 아두이노/웹 모듈을 연동하여 지상통제시스템(GCS) 모바일 인터페이스 프로토타입을 제작한 프로젝트입니다.',
      roles: [
        'CATIA 기반 쿼드콥터 프레임 구조 설계 및 공력/진동 안정성 해석',
        '3D 프린터를 활용한 커스텀 마운트 및 모듈 하우징 출력',
        '웹 기반 무선 통신(WebSockets/Serial) 기반 드론 센서 데이터 모니터링 인터페이스 설계'
      ],
      tech: ['CATIA V5', '3D Printing', 'Arduino', 'WebSockets', 'Drone Hardware'],
      liveUrl: '#'
    },
    p3: {
      badge: '기계 & 3D CAD',
      title: '정밀 감속 유성기어박스 3D CAD 모델링',
      overview: '고토크 전동 모터와 결합되는 2단 유성기어(Planetary Gear) 감속기를 정밀 3D CAD로 설계하고 치형 간섭 및 간이 응력 해석을 진행한 기계공학 핵심 프로젝트입니다.',
      roles: [
        'Inventor 기반 유성기어 치형 피치 및 잇수 계산 정밀 모델링',
        '동력 전달 효율 측정을 위한 감속비(1:16) 계산 및 공차 체크',
        '3D 렌더링 샷 제작 및 조립 튜토리얼 분해도(Explosion View) 작성'
      ],
      tech: ['Autodesk Inventor', 'Mechanism Design', '3D Rendering', 'Stress Analysis'],
      liveUrl: '#'
    },
    p4: {
      badge: '항공우주 공학',
      title: '모형 로켓 공기역학 핑거 핀(Fin) 형상 최적화',
      overview: '공기역학적 쇄풍 효과 및 앙각(AoA)에 따른 하중을 최소화하는 로켓 핀 형상을 설계하고 시뮬레이션 데이터를 해석한 프로젝트입니다.',
      roles: [
        'OpenRocket 및 CFD 프로그램을 활용한 로켓 공력계수(Cd, Cl) 측정',
        '다양한 Fin 형상(Trapezoidal vs Elliptical)에 따른 비행 안정도 비교 연구',
        '풍동 실험 데이터 정리를 통한 최적 마운팅 위치 선정'
      ],
      tech: ['Aerodynamics', 'CFD Basics', 'OpenRocket', '3D Modeling'],
      liveUrl: '#'
    }
  };

  // 1. LocalStorage Admin Profile Loading
  loadAdminProfile();

  // 2. Timeline Category Filter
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

  // 3. Project Detail Modal Setup
  const projectModal = document.getElementById('projectModal');
  const closeProjectModalBtn = document.getElementById('closeProjectModal');
  const closeProjectModalBtn2 = document.getElementById('closeProjectModalBtn');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalOverview = document.getElementById('modalOverview');
  const modalRoleList = document.getElementById('modalRoleList');
  const modalTechTags = document.getElementById('modalTechTags');
  const modalLiveBtn = document.getElementById('modalLiveBtn');

  // Trigger modal from timeline buttons & project grid cards
  document.addEventListener('click', (e) => {
    const triggerBtn = e.target.closest('.open-modal-btn') || e.target.closest('.project-card');
    if (triggerBtn) {
      const pid = triggerBtn.dataset.id || 'p1';
      openProjectModal(pid);
    }
  });

  function openProjectModal(pid) {
    const data = projectData[pid] || projectData['p1'];
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;

    modalRoleList.innerHTML = '';
    data.roles.forEach(role => {
      const li = document.createElement('li');
      li.textContent = role;
      modalRoleList.appendChild(li);
    });

    modalTechTags.innerHTML = '';
    data.tech.forEach(t => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      modalTechTags.appendChild(span);
    });

    projectModal.classList.add('active');
  }

  [closeProjectModalBtn, closeProjectModalBtn2].forEach(btn => {
    btn?.addEventListener('click', () => projectModal.classList.remove('active'));
  });

  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.classList.remove('active');
  });

  // 4. Admin Login & Live Edit Modal Logic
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
    adminModal.classList.add('active');
    // Check if already logged in session
    if (sessionStorage.getItem('isAdminLoggedIn') === 'true') {
      showAdminEditView();
    } else {
      adminLoginView.style.display = 'block';
      adminEditView.style.display = 'none';
    }
  }

  openAdminBtn?.addEventListener('click', openAdminModalHandler);
  openAdminFooterBtn?.addEventListener('click', openAdminModalHandler);
  closeAdminModal?.addEventListener('click', () => adminModal.classList.remove('active'));

  submitAdminLogin?.addEventListener('click', () => {
    const pwd = adminPassword.value.trim();
    if (pwd === 'admin123' || pwd === 'admin') {
      sessionStorage.setItem('isAdminLoggedIn', 'true');
      showToast('🔑 관리자 로그인 성공! 이제 자기소개를 직접 편집하실 수 있습니다.');
      showAdminEditView();
    } else {
      adminLoginError.style.display = 'block';
    }
  });

  function showAdminEditView() {
    adminLoginView.style.display = 'none';
    adminEditView.style.display = 'block';
    adminLoginError.style.display = 'none';

    // Populate current text into form inputs
    const currentHeadline = document.getElementById('aboutHeadlineDisplay').innerText;
    const currentText = document.getElementById('aboutTextDisplay').innerText;
    
    editHeadline.value = currentHeadline.replace(/^"|"$/g, '');
    editText.value = currentText;
    editSkills.value = "3D 모델링 (CATIA / Inventor), 드론 프레임 설계 & 제어, 메카니즘 구조 분석, Vibe Coding (AI-Assisted Dev), Web App (HTML5 / JS / CSS)";
  }

  saveAdminChanges?.addEventListener('click', () => {
    const newHeadline = editHeadline.value.trim();
    const newText = editText.value.trim();
    const newSkillsStr = editSkills.value.trim();

    if (newHeadline) {
      document.getElementById('aboutHeadlineDisplay').innerText = `"${newHeadline}"`;
      localStorage.setItem('portfolio_headline', newHeadline);
    }
    if (newText) {
      document.getElementById('aboutTextDisplay').innerText = newText;
      localStorage.setItem('portfolio_text', newText);
    }
    if (newSkillsStr) {
      const tagsContainer = document.getElementById('skillsTagsContainer');
      const tagsArr = newSkillsStr.split(',').map(s => s.trim()).filter(Boolean);
      tagsContainer.innerHTML = '';
      tagsArr.forEach(st => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.innerHTML = `<i class="fa-solid fa-check"></i> ${st}`;
        tagsContainer.appendChild(span);
      });
      localStorage.setItem('portfolio_skills', JSON.stringify(tagsArr));
    }

    showToast('✨ 자기소개 내용이 성공적으로 수정 및 저장되었습니다!');
    adminModal.classList.remove('active');
  });

  logoutAdmin?.addEventListener('click', () => {
    sessionStorage.removeItem('isAdminLoggedIn');
    showToast('🔒 관리자 로그아웃 되었습니다.');
    adminModal.classList.remove('active');
  });

  function loadAdminProfile() {
    const savedHeadline = localStorage.getItem('portfolio_headline');
    const savedText = localStorage.getItem('portfolio_text');
    const savedSkills = localStorage.getItem('portfolio_skills');

    if (savedHeadline) {
      document.getElementById('aboutHeadlineDisplay').innerText = `"${savedHeadline}"`;
    }
    if (savedText) {
      document.getElementById('aboutTextDisplay').innerText = savedText;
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
        console.error(e);
      }
    }
  }

  // 5. Resume Download Action Simulation
  const resumeBtns = [
    document.getElementById('downloadResumeBtn'),
    document.getElementById('contactDownloadResume')
  ];

  resumeBtns.forEach(btn => {
    btn?.addEventListener('click', () => {
      showToast('📄 홍길동_이력서_항공우주_바이브코딩.pdf 다운로드를 시작합니다.');
    });
  });

  // 6. Contact Form Handler
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const senderName = document.getElementById('senderName').value;
    showToast(`✉️ ${senderName}님, 메시지가 홍길동 님에게 성공적으로 전송되었습니다!`);
    contactForm.reset();
  });

  // Demo Toast Triggers
  document.addEventListener('click', (e) => {
    if (e.target.closest('.demo-toast-btn')) {
      e.preventDefault();
      showToast('🚀 실체화된 프로토타입 시연 링크로 이동 중입니다.');
    }
  });

  // Toast Notification Helper
  function showToast(message) {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-info" style="color:var(--cyan-primary)"></i> ${message}`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
});
