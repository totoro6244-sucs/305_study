# Vogue 적응형 웹 프로젝트 작업계획서

본 문서는 폴더 내 4개의 디자인 시안 PDF(`main_homme.pdf`, `girl.pdf`, `kids.pdf`, `menu_click.pdf`)를 기반으로 HTML, CSS, JavaScript를 활용하여 적응형 웹(Adaptive Web)을 구축하기 위한 사전 작업계획서입니다.

---

## 1. 디자인 시안 분석 요약

| 시안 파일 | 페이지 / 상태 | 주요 특징 및 레이아웃 구성 |
| :--- | :--- | :--- |
| **`main_homme.pdf`** | **Vogue Homme** (메인) | 4×4 비대칭 그리드. 좌측 상단 햄버거 메뉴(`≡`), `Vogue Homme` 타이틀(2열), 소셜 아이콘(Twitter, Facebook, Mail), `Travis Crown`, `Dior`, `Best Qualified Goods`, `Sports` 텍스트 블록과 흑백/모노톤 패션 화보 및 제품(시계) 이미지 배치. |
| **`girl.pdf`** | **Vogue Girl** | 4×4 비대칭 그리드. `tremendous`, `Vogue Girl`(2열), `Accessories`, `Jewelry` 텍스트 블록과 핸드백, 선글라스, 모델 인물(전신/얼굴/눈/입술 클로즈업) 흑백 화보 배치. |
| **`kids.pdf`** | **Vogue Kids** | 4×4 비대칭 그리드. 좌측 2×4 영역 전체를 차지하는 대형 소년·부엉이 흑백 화보, 우측 상단 `Play & Dolls`, 장난감 비행기, `Vogue Kids`(2열), 소녀·강아지 화보, `Clothes`, 흰색 미니 피아노 이미지 배치. |
| **`menu_click.pdf`** | **3D 메뉴 활성화 상태** | 햄버거 메뉴 클릭 시 좌측에 V 로고와 네비게이션(`Homme`, `Girl`, `Kids`) 사이드바가 등장하며, 우측 메인 컨텐츠 영역이 CSS 3D Transform(`perspective`, `rotateY`)을 통해 뒤로 비스듬히 기울어지는 인터랙션. |

---

## 2. 적응형 웹(Adaptive Web) 구성요소 및 구조도

### 2.1 데스크탑 적응형 웹 핵심 구성요소
1. **뷰포트 및 최소 너비 설정**: 데스크탑 환경(`1024px` 이상)을 기준으로 `min-width` 및 `100vw / 100vh` 뷰포트 비율을 유지하여 화면 크기에 맞게 유동적으로 대응.
2. **데스크탑 해상도별(Breakpoint) 적응형 대응**:
   - **와이드 데스크탑 (`>= 1600px`)**: 최대 컨테이너 너비 제한 또는 여백 확장, 4×4 비대칭 그리드 비율 유지 및 선명한 고해상도 이미지 출력.
   - **표준 데스크탑 (`1280px ~ 1599px`)**: PDF 시안 기준의 4열 비대칭 CSS Grid + 3D 원근감(`perspective`) 사이드바 메뉴 최적화.
   - **소형 데스크탑 / 노트북 (`1024px ~ 1279px`)**: 4열 그리드 구조는 유지하되, 그리드 셀 높이/간격 및 폰트 크기 축소, 3D 회전 각도 및 여백 미세 조정으로 스크롤 최소화.
3. **유동적 미디어 및 타이포그래피**:
   - 이미지: `object-fit: cover` 및 컨테이너 비율 유지로 데스크탑 창 크기 조절 시 이미지 왜곡 방지.
   - 폰트: `clamp()` 또는 데스크탑 해상도 구간별 `rem` 단위 조절로 가독성 확보.
4. **마우스/포인터 인터랙션**: 데스크톱 환경에 맞춘 호버(Hover) 효과 및 클릭 기반 3D 메뉴 트랜지션.

### 2.2 시스템 및 데스크탑 적응형 레이아웃 구조도

```mermaid
flowchart TD
    A["Desktop Viewport (100vw x 100vh, min-width: 1024px)"] --> B["Sidebar Navigation (V Logo, Homme, Girl, Kids)"]
    A --> C["Main Content Wrapper (3D Perspective Target)"]
    
    C --> D{"Desktop Resolution Check"}
    D -->|"Wide >= 1600px"| E["4-Column Grid (Max-width/Full) + 3D RotateY Menu"]
    D -->|"Standard 1280px~1599px"| F["4-Column Grid (Base) + 3D RotateY Menu"]
    D -->|"Laptop 1024px~1279px"| G["4-Column Grid (Compact Scale) + Adjusted 3D Tilt"]
    
    B -->|"Menu Click"| H["Toggle .is-menu-open Class"]
    H -->|"Activates"| C
```

### 2.3 페이지 전환 및 상태 흐름도

```mermaid
sequenceDiagram
    participant User as 사용자
    participant Trigger as 햄버거 버튼 (≡)
    participant Nav as 좌측 사이드바 (Nav)
    participant Main as 메인 그리드 영역

    User->>Trigger: 클릭 / 터치
    Trigger->>Nav: 사이드바 슬라이드 인 (Active)
    Trigger->>Main: 3D Transform 적용 (perspective + rotateY)
    User->>Nav: 메뉴 선택 (Homme / Girl / Kids)
    Nav->>Main: 해당 섹션 데이터/페이지 로드 및 3D 상태 해제
```

---

## 3. 프로젝트 디렉토리 구조 (예정)

```text
vogue/
├── index.html          # 단일 HTML 파일 (<section> 박스로 Homme, Girl, Kids 모두 포함)
├── css/
│   ├── reset.css       # 브라우저 기본 스타일 초기화
│   ├── common.css      # 공통 변수, 폰트, 3D 메뉴 레이아웃 스타일
│   ├── grid.css        # Homme / Girl / Kids 섹션별 비대칭 그리드 스타일
│   └── responsive.css  # 데스크탑 해상도별 적응형 미디어 쿼리 (Wide / Standard / Laptop)
├── js/
│   └── main.js         # 햄버거 메뉴 토글, 3D 상태 제어, <section> 전환 로직
└── images/             # 시안별 화보 및 제품 이미지 에셋
```

---

## 4. 단계별 구현 계획

### Phase 1: HTML 시맨틱 마크업 (`index.html` 단일 구조)
- `<nav class="sidebar">` 영역: 좌측 사이드바 컨테이너. 내부에 V 로고(`.nav-logo`) 및 `Homme`, `Girl`, `Kids` 네비게이션 리스트(`.nav-list`, `.nav-item`) 마크업.
- `<main class="content-wrap">` 영역: `<section id="homme">`, `<section id="girl">`, `<section id="kids">` 박스들을 하나로 묶는 부모 컨테이너이자 3D 플립 트랜지션 타겟. 상단에 햄버거 메뉴 트리거 버튼 배치.
- `<section>` 박스 구성: `index.html` 내부에 3개의 `<section>` 박스를 순차적으로 배치하여 하나의 단조로운 문서 구조로 통합하고, 각 섹션 내부의 그리드 아이템을 `<article>`, `<figure>`로 구성.

### Phase 2: CSS 스타일링 및 적응형 구현
- **컬러 팔레트**: 모노톤 그레이스케일(`#e5e5e5`, `#cccccc`, `#999999`, `#666666`, `#333333`, `#000000`, `#ffffff`) 변수화(`:root`).
- **그리드 시스템**: `display: grid`와 `grid-column` / `grid-row` (`span`)을 활용해 각 PDF 시안의 비대칭 블록 정확히 구현.
- **3D 메뉴 플립 인터랙션**:
  - 부모 뷰포트에 `perspective` 및 `transform-style: preserve-3d` 적용.
  - `nav.sidebar`: `transform-origin: left center`를 기준으로 뒤쪽(`rotateY(90deg)` 등)에서 앞쪽(`rotateY(0deg)`)으로 열리는 플립 스타일.
  - `main.content-wrap` (Homme, Girl, Kids 섹션 통합 박스): `transform-origin: right center`를 기준으로 뒤쪽(`rotateY(-15deg)` 등)으로 밀리는 플립 스타일.
- **개별 그리드 박스 360도 플립 인터랙션**:
  - `homme` 내부 11개 박스, `girl` 내부 11개 박스, `kids` 내부 7개 박스 각각에 `perspective` / `transform-style: preserve-3d` 및 `rotateY(360deg)`(또는 `rotateX(360deg)`) 애니메이션 적용.
  - 섹션 전체가 아니라 **내부의 개별 박스 하나하나가 각각 독립적으로 360도 플립**되도록 설정.
- **데스크탑 적응형 미디어 쿼리**: `1600px`, `1280px`, `1024px` 기준으로 그리드 비율, 폰트 크기, 3D 트랜지션 여백을 데스크탑 화면 크기에 맞게 조정.

### Phase 3: JavaScript 인터랙션
- 햄버거 버튼 클릭 시 `body` 또는 컨테이너에 `.menu-open` 클래스 토글.
- 메뉴 열린 상태에서 메인 영역 클릭 시 메뉴 닫힘 처리.
- `nav.sidebar` 내부의 `Homme`, `Girl`, `Kids` 메뉴 클릭 시 페이지 이동 없이 `index.html` 내 해당 `<section>` 박스만 활성화(`.active` 클래스 토글)하고 3D 메뉴 상태 해제.
- 메뉴 클릭으로 섹션이 전환될 때, 해당 섹션 내부의 개별 박스들(`homme` 11개, `girl` 11개, `kids` 7개)에 360도 플립 애니메이션 클래스(예: `.flip-active`)를 각각 트리거(필요시 재실행을 위한 리플로우 처리 포함).

### Phase 4: 테스트 및 검증
- 다양한 데스크탑 해상도(1920px, 1440px, 1280px, 1024px) 및 브라우저 창 크기 조절 시 레이아웃 깨짐 여부 확인.
- 3D 메뉴 애니메이션 프레임 드랍 및 마우스 호버/클릭 동작 점검.
