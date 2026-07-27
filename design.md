# 🎨 홍길동 포트폴리오 UI/UX 디자인 시스템 가이드 (design.md)

> **문서 버전:** v1.0  
> **작성일:** 2026년 7월 27일  
> **역할:** 프론트엔드 개발 역량을 갖춘 UI/UX 디자인 전문가  
> **기반 문서:** [PRD 문서 (prd.md)](file:///C:/Users/kim-0/.gemini/antigravity-ide/scratch/portfolio/prd.md)  
> **콘셉트 키워드:** `Space Grotesk` + `Noto Sans KR`, 하이테크 퓨처리스틱, 다크/라이트 듀얼 테마, 마이크로 인터랙션  

---

## 📌 1. 디자인 비전 & 테마 콘셉트 (Design Vision & Strategy)

본 포트폴리오 디자인 시스템은 **항공우주공학의 정밀함(Precision)**과 **바이브 코딩(AI-Assisted Dev)의 신속성(Agility)**을 조화롭게 시각화하는 것을 목표로 합니다.

### 🎯 디자인 핵심 목표
1. **트렌디한 IT 스타트업 감성:** 타이포그래피로 `Space Grotesk`와 `Noto Sans KR`을 결합하여 현대적이고 차별화된 세련미 제공.
2. **20-30대 사기업 면접관 맞춤 듀얼 테마:** 
   - **다크 모드 (기본):** 항공우주·드론 코스믹 뷰 및 하이테크 몰입감 제공.
   - **라이트 모드 (전환 가능):** 면접관의 선호 및 눈의 피로도에 따라 깔끔하고 가독성 높은 라이트 톤 전환 지원.
3. **직관적인 시스템 컴포넌트화:** 모든 버튼, 카드, 폼, 모달 규격을 모듈화하여 개발 유지보수성 최적화.

---

## 🎨 2. 컬러 시스템 (Color Palette System)

### 2.1 다크 테마 팔레트 (Dark Mode - Default)

| 구 분 | 색상 이름 | HEX / RGBA | 용도 및 시각 가이드 |
| :--- | :--- | :--- | :--- |
| **Main Background** | Deep Space Dark | `#0B0D17` | 메인 페이지 전체 배경 색상 |
| **Surface / Card** | Glass Navy | `rgba(18, 24, 41, 0.75)` | 카드, 패널, 모달 배경 (Glassmorphic) |
| **Primary Accent** | Neon Cyan | `#00F0FF` | 메인 하이라이트, 1순위 버튼, 활성 탭 |
| **Secondary Accent** | Electric Purple | `#7000FF` | 바이브코딩 강조, 2순위 버튼, 포인트 |
| **Success / Active** | Cyber Green | `#00FFAA` | 실시간 상태 알림(Pulse Dot), 완료 태그 |
| **Warning / Gold** | Amber Gold | `#FFB800` | 기계/3D CAD 태그, 경고 및 강조 |
| **Text Primary** | Cosmic White | `#F0F4F8` | 메인 타이틀, 주요 본문 (명암비 15:1 이상) |
| **Text Muted** | Slate Gray | `#94A3B8` | 서브 캡션, 날짜, 설명글 |
| **Border / Line** | Glow Cyan Border | `rgba(0, 240, 255, 0.18)` | 패널 테두리, 시각적 그리드 선 |

---

### 2.2 라이트 테마 팔레트 (Light Mode - Switchable)

| 구 분 | 색상 이름 | HEX / RGBA | 용도 및 시각 가이드 |
| :--- | :--- | :--- | :--- |
| **Main Background** | Clean Slate Light | `#F8FAFC` | 라이트 모드 메인 배경 |
| **Surface / Card** | Pure White Glass | `rgba(255, 255, 255, 0.85)` | 라이트 패널 및 카드 배경 |
| **Primary Accent** | Deep Tech Blue | `#0066FF` | 라이트 모드 메인 포인트 컬러 |
| **Secondary Accent** | Royal Purple | `#6B21A8` | 라이트 모드 서브 포인트 컬러 |
| **Text Primary** | Obsidian Black | `#0F172A` | 높은 독해력의 본문 및 타이틀 |
| **Text Muted** | Cool Slate | `#64748B` | 서브 텍스트 및 부연 설명 |
| **Border / Line** | Light Slate Border | `rgba(15, 23, 42, 0.12)` | 라이트 모드 카드 테두리 |

---

## 🔤 3. 타이포그래피 시스템 (Typography System)

트렌디한 IT 스타트업 감성을 위해 영문/숫자 헤딩에는 **Space Grotesk**, 한글 본문 및 범용 텍스트에는 **Noto Sans KR**, 코드 및 태그에는 **Fira Code**를 적용합니다.

```
Font Family Stack:
- Title & Numbers: 'Space Grotesk', sans-serif
- Body & Korean: 'Noto Sans KR', sans-serif
- Code & Tech Badges: 'Fira Code', monospace
```

### 3.1 폰트 스케일 가이드 (Font Scale Table)

| 계 층 (Hierarchy) | Font Family | Size (px / rem) | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display H1 (Hero)** | Space Grotesk / Noto Sans KR | `44px / 2.75rem` | 800 (Bold) | 1.2 | `-0.02em` |
| **Heading H2 (Section)**| Space Grotesk / Noto Sans KR | `32px / 2.0rem` | 700 (Bold) | 1.3 | `-0.01em` |
| **Heading H3 (Card Title)**| Space Grotesk / Noto Sans KR | `22px / 1.375rem` | 700 (Bold) | 1.35 | `0em` |
| **Body Large (Intro)** | Noto Sans KR | `18px / 1.125rem` | 400 (Regular) | 1.6 | `0em` |
| **Body Medium (Default)**| Noto Sans KR | `15px / 0.9375rem` | 400 (Regular) | 1.65 | `0em` |
| **Body Small (Caption)** | Noto Sans KR | `13px / 0.8125rem` | 400 (Regular) | 1.5 | `0em` |
| **Tag & Badge / Code** | Fira Code / Space Grotesk | `12px / 0.75rem` | 600 (SemiBold)| 1.4 | `0.05em` |

---

## 📐 4. 레이아웃 & 그리드, 간격 시스템 (Layout & Grid)

### 4.1 8pt / 4pt 그리드 시스템
모든 마진(Margin), 패딩(Padding), 컴포넌트 크기는 4px/8px의 배수를 준수합니다.

- `space-xs`: `4px`
- `space-sm`: `8px`
- `space-md`: `16px`
- `space-lg`: `24px`
- `space-xl`: `32px`
- `space-2xl`: `48px`
- `space-3xl`: `80px`

### 4.2 컨테이너 폭 & 반응형 브레이크포인트 (Breakpoints)

```
[데스크톱 Desktop]   ≥ 1024px  | Max-width: 1200px | Padding: 24px
[태블릿 Tablet]      768px ~ 1023px | Max-width: 100%  | Padding: 20px
[모바일 Mobile]      < 768px   | Max-width: 100%  | Padding: 16px
```

---

## 🧩 5. UI 컴포넌트 세부 규격 (UI Component Specs)

### 5.1 버튼 시스템 (Button Specs)

| 버튼 종류 | 높이 (Height) | 패딩 (Padding) | 폰트 크기 / Weight | 모서리 라운딩 (Border Radius) |
| :--- | :--- | :--- | :--- | :--- |
| **Button Large (Primary)** | `48px` | `14px 28px` | `15px / 600` | `8px` |
| **Button Medium (Default)**| `40px` | `10px 20px` | `14px / 600` | `8px` |
| **Button Small (Compact)** | `32px` | `6px 14px` | `13px / 600` | `6px` |

#### 버튼 상태별 스타일 (State Variants)
- **Primary Button (Cyan Gradient):** `background: linear-gradient(135deg, #00F0FF, #0099FF)` | Text: `#050B14`
- **Secondary Button (Purple Gradient):** `background: linear-gradient(135deg, #7000FF, #A855F7)` | Text: `#FFFFFF`
- **Outline Button:** `background: rgba(255, 255, 255, 0.05)` | Border: `1px solid var(--border-color)`
- **Hover State:** `transform: translateY(-2px);` 및 테마 글로우 효과 (`box-shadow: 0 0 20px var(--cyan-glow)`)

---

### 5.2 카드 & 패널 규격 (Glassmorphic Cards)
- **배경 패널:** `backdrop-filter: blur(16px);`
- **테두리 (Border):** `1px solid rgba(0, 240, 255, 0.18)`
- **모서리 라운딩 (Radius):** `16px`
- **내부 패널 패딩:** 데스크톱 `32px` / 모바일 `20px`
- **카드 호버 인터랙션:** `border-color: rgba(0, 240, 255, 0.5);` 및 `box-shadow: 0 12px 40px rgba(0, 240, 255, 0.15);`

---

### 5.3 모달 & 팝업 규격 (Modal Specs)
- **최대 너비 (Max Width):** `640px` (프로젝트 상세 및 관리자 로그인 모달)
- **모달 백드롭 (Backdrop Blur):** `background: rgba(5, 8, 18, 0.85); backdrop-filter: blur(8px);`
- **모달 애니메이션:** 나타날 때 `translateY(20px) -> translateY(0)` + `opacity: 0 -> 1` (`0.3s ease`)

---

### 5.4 폼 & 입력창 규격 (Form Control Specs)
- **입력창 높이:** `44px` (Textarea는 4줄 기준 최소 `120px`)
- **패딩:** `12px 16px`
- **포커스 상태 (Focus):** `border-color: #00F0FF; box-shadow: 0 0 10px rgba(0, 240, 255, 0.35);`

---

## ⚡ 6. 마이크로 인터랙션 & 애니메이션 가이드

1. **상태 알림 Pulse Dot:**
   - 구동 상태 표시 점에 `animation: pulse 1.8s infinite ease-in-out;` 적용.
2. **글로우 호버 (Glow Hover):**
   - 버튼 및 카드 호버 시 전환 시간 `transition: all 0.2s ease;`
3. **아바타 링 회전 (Spinning Ring):**
   - 아바타 외곽 파선 테두리에 `animation: spinRing 25s linear infinite;`
4. **토스트 알림 등장 (Toast Animation):**
   - 오른쪽 아래에서 `slideInRight 0.3s ease forwards`로 부드럽게 등장.

---

## ♿ 7. 접근성 (WCAG) & 듀얼 테마 반응형 가이드

1. **명암비 준수 (Contrast Ratio):**
   - 다크 모드 텍스트 (`#F0F4F8` on `#0B0D17`) 명암비 **15.2:1**로 WCAG AAA 레벨 충족.
   - 라이트 모드 텍스트 (`#0F172A` on `#F8FAFC`) 명암비 **16.5:1** 충족.
2. **터치 및 클릭 타겟 규격:**
   - 모바일 기기 기준 모든 클릭 가능한 버튼 및 아이콘 최소 영역 `44px × 44px` 확보.

---

## 💻 8. 프로젝트 실전 적용 CSS Variables 코드 (Reference Code)

아래 레퍼런스 코드를 CSS에 적용하면 다크/라이트 듀얼 테마 및 디자인 가이드 시스템을 즉시 구동할 수 있습니다.

```css
/* ==========================================================================
   Design System CSS Variables (Dark & Light Dual Mode)
   ========================================================================== */

@import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Noto+Sans+KR:wght@300;400;500;700&family=Space+Grotesk:wght@500;700;800&display=swap');

:root {
  /* [Dark Theme Defaults] */
  --bg-dark: #0b0d17;
  --bg-card: rgba(18, 24, 41, 0.75);
  --bg-card-hover: rgba(26, 35, 60, 0.85);
  
  --cyan-primary: #00f0ff;
  --cyan-glow: rgba(0, 240, 255, 0.35);
  --purple-accent: #7000ff;
  --purple-glow: rgba(112, 0, 255, 0.35);
  --green-bright: #00ffaa;
  --amber-accent: #ffb800;
  
  --text-main: #f0f4f8;
  --text-muted: #94a3b8;
  --border-color: rgba(0, 240, 255, 0.18);
  --border-glow: rgba(0, 240, 255, 0.5);

  /* Typography Stack */
  --font-heading: 'Space Grotesk', sans-serif;
  --font-body: 'Noto Sans KR', sans-serif;
  --font-code: 'Fira Code', monospace;

  /* Transitions & Shadows */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
}

/* [Light Theme Overrides] */
[data-theme="light"] {
  --bg-dark: #f8fafc;
  --bg-card: rgba(255, 255, 255, 0.85);
  --bg-card-hover: rgba(241, 245, 249, 0.95);
  
  --cyan-primary: #0066ff;
  --cyan-glow: rgba(0, 102, 255, 0.25);
  --purple-accent: #6b21a8;
  --purple-glow: rgba(107, 33, 168, 0.25);
  --green-bright: #059669;
  --amber-accent: #d97706;
  
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: rgba(15, 23, 42, 0.12);
  --border-glow: rgba(0, 102, 255, 0.4);
  --glass-shadow: 0 8px 30px 0 rgba(15, 23, 42, 0.08);
}
```
