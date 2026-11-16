# 김유나 포트폴리오

GitHub Pages용 HTML/CSS 사이트. 블루·라벤더 색감, Pretendard, 대형 타이포그래피.

## 구성
- `index.html`: 소개, 마케팅(광고 퍼널·소재·채팅형 광고·문의 데이터·홈페이지), AI 콘텐츠(롱폼 영상·인스타그램), 게임 《철거 전야》(가제), 그 밖의 프로젝트, 수상, 교육
- `pj.css`: 프로젝트 블록(목표·Skill·역할·성과 + 작업 이미지). PDF 포트폴리오와 같은 구성·색
- `assets/pf/`: 작업 이미지. `assets/kimyuna_portfolio.pdf`: 같은 디자인의 PDF 포트폴리오
- `about.html`, `marketing.html`: 이전 상세 페이지

본인 사진은 쓰지 않습니다. 수상 사진은 얼굴 모자이크본만 씁니다.

## 프로젝트 블록 갱신
PDF 원본 `output/pdf/_claude_rebuild_20261116/portfolio_web.html`을 고친 뒤 같은 폴더의 `build_web.py`를 실행하면 `index.html`의 `<!--PJ-START-->`~`<!--PJ-END-->` 사이가 다시 만들어집니다.

## 실행
이 디렉터리에서 `python -m http.server 4173 --bind 127.0.0.1`. `main` 루트가 https://sio60.github.io/ 로 배포됩니다.
