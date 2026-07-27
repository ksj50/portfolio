/**
 * ==========================================================================
 * 프로젝트 데이터 스토어 (projectsData.js)
 * - 홍길동 포트폴리오의 각 프로젝트 상세 정보 및 배포/시연 링크 관리
 * ==========================================================================
 */

export const projectData = {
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
    tech: ['HTML5', 'CSS3 (Vanilla)', 'JavaScript (ES6 Modules)', 'Vibe Coding', 'Vercel Ready'],
    liveUrl: 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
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
    liveUrl: 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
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
    liveUrl: 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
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
    liveUrl: 'https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11'
  }
};
