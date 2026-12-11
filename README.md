# TWG TEA Landing Page

정적 HTML/CSS/JavaScript로 구성된 반응형 랜딩 페이지입니다.

## 실행 방법
1. `twg-tea-landing` 폴더를 압축 해제합니다.
2. VS Code에서 폴더를 엽니다.
3. `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.
4. Live Server가 없다면 VS Code 확장 메뉴에서 `Live Server`를 설치합니다.

## 프로젝트 구조

```text
twg-tea-landing/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        ├── hero-product.jpg
        ├── signature-black-tea.jpg
        ├── signature-green-tea.jpg
        ├── signature-rooibos.jpg
        ├── signature-herbal.jpg
        ├── tea-moment.jpg
        ├── gift-classic.jpg
        ├── gift-assorted.jpg
        ├── gift-discovery.jpg
        ├── gift-black-box.jpg
        ├── brand-story.jpg
        └── logo.jpg
```

## 반응형 기준
- Desktop: 1200px 초과
- Tablet: 768px–1199px
- Mobile: 767px 이하

## 구현 기능
- 모바일 내비게이션 열기/닫기
- 시그니처 상품 카테고리 필터
- 스크롤 진입 시 부드러운 등장 애니메이션
- 이미지 호버 확대
- prefers-reduced-motion 접근성 설정 반영

## 이미지 출처 및 주의
`assets/images`의 사진은 사용자가 제공한 Desktop 레퍼런스 캡처에서 각 영역을 잘라 추출했습니다. 원본 Figma의 독립 이미지 파일이 제공되지 않았으므로 캡처 해상도 이상의 선명도를 복원할 수는 없습니다. 실제 서비스 배포 시에는 Figma에서 Export한 원본 이미지로 교체하면 가장 정확합니다.

## 편집 안내
- 디자인 변수 및 반응형 스타일: `assets/css/style.css` 상단
- 문구와 콘텐츠: `index.html`
- 인터랙션: `assets/js/main.js`
