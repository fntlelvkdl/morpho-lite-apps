# 003 - Helios Finance Theme Applied

## Date: 2025-01-01

### Overview

Morpho Lite Apps 프로젝트에 Helios Finance 테마를 성공적으로 적용했습니다.

---

## 변경된 파일 목록

### 1. `/apps/lite/src/index.css`

- **색상 시스템 업데이트**
  - Primary: `#de741e` (오렌지)
  - Secondary: `#f0e6d9` (라이트 베이지)
  - Background: `#F5EEE7` (베이지 배경)
  - Success: `#2DC24E` (녹색)
  - Error: `#e53e3e` (빨간색)
- **다크 모드 색상**

  - Background: `#1a1a1a`
  - Primary: `#e68a2e` (밝은 오렌지)
  - Secondary: `#3a332a` (다크 브라운)

- **Border Radius**: `0.5rem`
- **Focus Ring**: 오렌지 색상

### 2. `/packages/uikit/src/components/shadcn/button.tsx`

- 그라데이션 제거
- Helios Finance 색상 스킴 적용
- 호버 효과를 opacity 기반으로 변경
- Border radius를 `rounded-md`로 통일

### 3. `/packages/uikit/src/components/shadcn/card.tsx`

- Glass morphism 효과 제거
- 깔끔한 단색 카드 스타일 적용
- `rounded-lg` 적용

### 4. `/packages/uikit/src/components/shadcn/input.tsx`

- 보라색 테마 제거
- 표준 border와 background 적용
- 오렌지 focus ring 적용
- `rounded-md` 적용

### 5. `/packages/uikit/src/components/shadcn/dialog.tsx`

- 그라데이션 배경 제거
- 표준 배경색 적용
- `rounded-lg` 적용
- Backdrop blur 유지

### 6. `/packages/uikit/src/components/shadcn/sheet.tsx`

- 그라데이션 배경 제거
- 표준 배경색 적용
- Border radius 표준화

### 7. `/packages/uikit/src/components/shadcn/table.tsx`

- 테이블 호버 효과를 muted 색상으로 변경
- 헤더 텍스트 색상 조정
- 패딩 최적화

---

## 테마 특징

### Light Mode (기본)

- **배경**: 따뜻한 베이지 (#F5EEE7)
- **주요 색상**: 오렌지 (#de741e)
- **보조 색상**: 라이트 베이지 (#f0e6d9)
- **텍스트**: 다크 브라운 (#222)
- **카드**: 흰색 배경
- **Border**: 연한 회색

### Dark Mode

- **배경**: 다크 그레이 (#1a1a1a)
- **주요 색상**: 밝은 오렌지 (#e68a2e)
- **보조 색상**: 다크 브라운 (#3a332a)
- **텍스트**: 밝은 회색 (#f0f0f0)
- **카드**: 다크 그레이 (#2d2d2d)

---

## 특별 처리

### 테이블 헤더 텍스트 색상

오렌지 배경의 테이블 헤더에서 텍스트가 보이지 않는 문제를 해결하기 위해 CSS 규칙 추가:

```css
/* 오렌지 배경일 때 흰색 텍스트 */
.bg-primary th[data-slot="table-head"],
.bg-morpho-brand th[data-slot="table-head"] {
  color: white !important;
}
```

---

## 비교

### 이전 (Morpho 기본)

- 파란색 기반 테마
- 최소한의 스타일링
- 기본 shadow 효과

### 이후 (Helios Finance)

- 오렌지/베이지 색상 테마
- Bitcoin/금융 친화적 디자인
- 따뜻한 색감
- 향상된 가독성

---

## 테스트 체크리스트

- [x] Light 모드 색상 적용
- [x] Dark 모드 색상 적용
- [x] 버튼 스타일링
- [x] 카드 컴포넌트
- [x] 입력 필드
- [x] 다이얼로그/모달
- [x] 테이블 스타일
- [x] 테이블 헤더 가독성 문제 해결

---

## 참고사항

- Helios Finance의 실제 프로젝트 (`/Users/sangwon0001/Projects/helios/btc-lending/frontend`)의 스타일을 기반으로 함
- Monda 폰트 사용 (Google Fonts)
- Bitcoin 친화적 색상 스킴 (오렌지 강조)
- 접근성 고려 (contrast ratios 유지)
