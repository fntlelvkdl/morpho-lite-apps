# 001 - Theme Change Work Log

## Project: Morpho Lite Apps → Aave-style Design Update

### Overview
프로젝트를 Aave 포크 디자인과 유사한 스타일로 업데이트하기 위한 테마 변경 작업 목록

---

## 1. 색상 시스템 (Color System)

### 현재 Morpho 색상
- **Primary Brand**: `hsl(219.3, 100%, 58%)` (밝은 파란색)
- **Active**: `hsl(218.9, 100%, 67.1%)` (연한 파란색)
- **Error**: `hsl(348.1, 100%, 73.3%)` (빨간색)
- **Valid**: `hsl(172.8, 48.9%, 43.7%)` (민트색)

### Aave 스타일로 변경해야 할 색상
- **Primary Brand**: 보라색 계열 (`#B6509E` 또는 유사)
- **Gradient Effects**: 보라색-핑크 그라데이션
- **Dark Theme Base**: 더 진한 배경색
- **Accent Colors**: 보라/핑크 계열

### 변경 파일
- `/apps/lite/src/index.css`
- `/apps/fallback/src/index.css`
- `/packages/uikit/src/components/shadcn/*.tsx` (색상 참조)

---

## 2. Border Radius (모서리 둥글기)

### 현재 설정
- **기본 radius**: `0.6rem` (약간 둥근 모서리)
- **Button radius**: `rounded-md` (중간 둥글기)
- **Card radius**: `rounded-xl` (크게 둥근)
- **Dialog radius**: `rounded-lg`

### Aave 스타일 변경
- **기본 radius**: `1rem` 또는 `1.25rem` (더 둥근 모서리)
- **Button radius**: `rounded-lg` 또는 `rounded-xl`
- **Card radius**: `rounded-2xl` (매우 둥근)
- **Input radius**: `rounded-xl`

### 변경 파일
- `/apps/lite/src/index.css` (--radius 변수)
- `/packages/uikit/src/components/shadcn/button.tsx`
- `/packages/uikit/src/components/shadcn/card.tsx`
- `/packages/uikit/src/components/shadcn/input.tsx`
- `/packages/uikit/src/components/shadcn/dialog.tsx`
- `/packages/uikit/src/components/shadcn/sheet.tsx`

---

## 3. 그림자 효과 (Shadow Effects)

### 현재 설정
- 기본 shadow: `shadow-sm`, `shadow-xs`
- Card shadow: `shadow-sm`

### Aave 스타일 변경
- 더 부드럽고 깊은 그림자
- Elevation levels 추가
- Glow effects for hover states

### 변경 파일
- 모든 컴포넌트의 shadow 클래스
- Tailwind 설정에 custom shadow 추가 필요

---

## 4. 버튼 스타일 (Button Styles)

### 현재 설정
- 단색 배경
- Hover: 투명도 변경 (`hover:bg-primary/90`)

### Aave 스타일 변경
- 그라데이션 배경 옵션 추가
- Hover: 그라데이션 강조 효과
- 더 큰 padding과 font-weight

### 변경 파일
- `/packages/uikit/src/components/shadcn/button.tsx`

---

## 5. 카드 및 컨테이너 (Cards & Containers)

### 현재 설정
- 단색 배경
- 얇은 border

### Aave 스타일 변경
- Glass morphism 효과
- Backdrop blur
- 미묘한 그라데이션 오버레이

### 변경 파일
- `/packages/uikit/src/components/shadcn/card.tsx`
- `/apps/lite/src/components/cta-card.tsx`

---

## 6. 테이블 스타일 (Table Styles)

### 현재 설정
- 기본 테이블 스타일
- Hover: `hover:bg-secondary`

### Aave 스타일 변경
- Row spacing 증가
- Hover: 부드러운 highlight 효과
- Cell padding 증가

### 변경 파일
- `/packages/uikit/src/components/shadcn/table.tsx`
- `/apps/lite/src/components/earn-table.tsx`
- `/apps/lite/src/components/borrow-table.tsx`

---

## 7. 헤더 및 네비게이션 (Header & Navigation)

### 현재 설정
- 단색 배경 (`bg-primary`)
- 기본 그림자

### Aave 스타일 변경
- Glass morphism 효과
- Backdrop blur
- 그라데이션 또는 반투명 배경

### 변경 파일
- `/apps/lite/src/components/header.tsx`
- `/apps/fallback/src/components/header.tsx`

---

## 8. 입력 필드 (Input Fields)

### 현재 설정
- 기본 border
- `rounded-md`

### Aave 스타일 변경
- 더 큰 padding
- `rounded-xl` 또는 `rounded-2xl`
- Focus: 보라색 glow 효과

### 변경 파일
- `/packages/uikit/src/components/shadcn/input.tsx`
- `/packages/uikit/src/components/shadcn/select.tsx`

---

## 9. 모달 및 시트 (Modals & Sheets)

### 현재 설정
- 기본 backdrop blur
- `rounded-lg`

### Aave 스타일 변경
- 더 강한 blur 효과
- `rounded-2xl`
- 부드러운 애니메이션

### 변경 파일
- `/packages/uikit/src/components/shadcn/dialog.tsx`
- `/packages/uikit/src/components/shadcn/sheet.tsx`
- `/apps/lite/src/components/welcome-modal.tsx`

---

## 10. 폰트 및 타이포그래피 (Fonts & Typography)

### 추가 고려사항
- Font weight 조정 (더 굵은 헤딩)
- Letter spacing 조정
- Line height 최적화

---

## 11. 애니메이션 및 트랜지션 (Animations & Transitions)

### 현재 설정
- 기본 transition duration
- Simple ease curves

### Aave 스타일 변경
- 더 부드러운 easing curves
- Micro-interactions 추가
- Loading states 개선

---

## 12. 아이콘 및 일러스트레이션 (Icons & Illustrations)

### 고려사항
- 아이콘 크기 조정
- 색상 테마에 맞는 아이콘 색상
- Hover states for icons

---

## 우선순위 작업 순서

1. **색상 시스템 변경** (index.css 파일들)
2. **Border radius 업데이트** (CSS 변수 및 컴포넌트)
3. **버튼 스타일 개선** (button.tsx)
4. **카드 및 컨테이너 스타일** (card.tsx)
5. **입력 필드 스타일** (input.tsx, select.tsx)
6. **테이블 스타일** (table 컴포넌트들)
7. **헤더/네비게이션** (header.tsx)
8. **모달/시트** (dialog.tsx, sheet.tsx)
9. **그림자 효과 조정**
10. **애니메이션 개선**

---

## 참고사항

- 모든 변경사항은 라이트/다크 모드 모두 고려
- 접근성 유지 (contrast ratios)
- 기존 기능 손상 없이 스타일만 변경
- 반응형 디자인 유지