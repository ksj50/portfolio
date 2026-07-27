# 🚀 홍길동 개인 포트폴리오 (Aerospace & Vibe Coding Portfolio)

> 항공우주공학 전공 지식과 3D CAD 모델링, 드론 자율제어 시스템, AI 조력 바이브 코딩(Vibe Coding) 기술을 융합한 개인 웹/앱 포트폴리오 서비스입니다.

---

## 📌 주요 특징 (Key Features)

- **하이테크 퓨처리스틱 UI/UX:** `Space Grotesk` + `Noto Sans KR` 폰트 스택 및 코스믹 다크 Glassmorphism 스타일링
- **다크 / 라이트 듀얼 테마 (Dual Theme):** 상단 헤더 ☀️/🌙 버튼을 통한 실시간 모드 전환
- **나만 편집 가능한 관리자 자기소개 (Admin Edit):** 비밀번호(`admin123`) 기반 실시간 프로필/기술 태그 수정 및 LocalStorage 연동
- **연도별 타임라인 스토리보드:** 2024~2026년 프로젝트 및 학술 활동 시각화 및 분야별(항공우주, 기계 3D, 바이브 코딩) 필터링
- **대화형 프로젝트 모달 & 시연 연동:** 프로젝트 카드 클릭 시 상세 성과, 기술 스택 팝업 및 외부 시연 서비스 링크 연결
- **독립 컴포넌트 구조:** CSS 및 JS 컴포넌트 분리 (`css/components/`, `js/components/`) 및 `components-demo.html` 데모 페이지 포함

---

## 📂 프로젝트 폴더 구조

```text
portfolio/
├── index.html                     # 메인 포트폴리오 웹사이트
├── components-demo.html           # UI 컴포넌트 데모 쇼케이스 페이지
├── prd.md                         # 제품 요구사항 정의서
├── design.md                      # UI/UX 디자인 시스템 가이드
│
├── css/                           # [CSS 모듈 분리]
│   ├── base.css                   # 리셋, 폰트 및 듀얼 테마 변수
│   ├── layout.css                 # 레이아웃 그리드 & 섹션 배치
│   ├── style.css                  # 통합 매니페스트 (@import)
│   └── components/                # 재사용 UI 컴포넌트 (버튼, 배지, 카드, 폼, 모달 등)
│
├── js/                            # [JavaScript 모듈 분리]
│   ├── main.js                    # 메인 애플리케이션 진입점
│   ├── data/                      # 프로젝트 데이터 스토어
│   ├── utils/                     # 공통 유틸리티 (Storage, Toast)
│   ├── modules/                   # 타임라인, 모달, 관리자, 폼 모듈
│   └── components/                # 재사용 JS 컴포넌트 (Button, Badge, Card, Modal, Navbar, Toast)
│
└── assets/                        # 이미지 및 자산 폴더
```

---

## 🌐 라이브 시연 링크 (Live Demo)

- **AI Studio 서비스 연동:** [https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11](https://ai.studio/apps/ff12c648-8c84-444f-a1ce-fa870ec26b11)
- **GitHub 저장소:** [https://github.com/ksj50/portfolio.git](https://github.com/ksj50/portfolio.git)

---

## 🛠️ 개발 및 실행 방법

1. 저장소 클론 (Clone Repository)
   ```bash
   git clone https://github.com/ksj50/portfolio.git
   cd portfolio
   ```

2. 로컬 웹 서버 실행 (Python 또는 Node serve)
   ```bash
   python -m http.server 8088
   ```
   웹 브라우저에서 `http://localhost:8088` 접속

---

&copy; 2026 HONG GIL-DONG. All Rights Reserved.
