# DoFlow(도플로우) B2B 포트폴리오 & 로컬 퍼스트 보안·자동화 앱 4종

별도 빌드 도구 없이 **GitHub Pages**에 바로 올릴 수 있는 정적 웹사이트입니다.

## 구성
- `index.html` / `styles.css` / `i18n.js` / `app.js` — 에디토리얼 스튜디오 톤 메인 포트폴리오 (`KR / EN` 전환, 방문자 2트랙 빠른 안내, `skill-audit-guard v2.1.0` 80/80·74 PASS 실측 성과, 라이브 앱 4종, 구축 사례, 납품 원칙, 패키지·절차, 문의 초안 생성기)
- `security/` — DoFlow v4.1 화이트박스 보안 아키텍처 케이스스터디 (컨테이너 최소 권한 + 위협-통제 매트릭스 + `KR / EN` 전환)
- `demo/` — **라이브 앱 1호:** 100% 로컬 주문·입금 정산 자동 대조기
- `scanner/` — **라이브 앱 2호:** `SKILL.md` 보안 정적 스캐너 (로컬 파일 업로드/드래그앤드롭 + SARIF 2.1.0 다운로드)
- `workbench/` — **라이브 앱 3호:** DoFlow CTF & Security Workbench (데이터 변환 파이프라인, JWT/Pwn/De Bruijn 계산기, 드림핵 체크리스트·Markdown 오답노트)
- `shorts/` — **라이브 앱 4호:** 1분 매장 홍보 쇼츠·릴스 생성기 (720×1280 9:16 로컬 MP4/WebM 녹화 + 인스타·쇼츠·당근 글)
- `assets/` / `robots.txt` / `sitemap.xml` / `.nojekyll` — SVG 파비콘·OG 프리뷰·SEO 및 GitHub Pages 배포 설정

## 테스트 & 로컬 미리보기
```powershell
cd C:\Users\dohye\Projects\doflow-portfolio
node --test scanner/tests/scanner-core.test.js
python -m http.server 8080
```
- 메인: `http://127.0.0.1:8080/`
- 보안 설계: `http://127.0.0.1:8080/security/`
- 정산 대조기: `http://127.0.0.1:8080/demo/`
- 1분 매장 쇼츠: `http://127.0.0.1:8080/shorts/`
- 스킬 스캐너: `http://127.0.0.1:8080/scanner/`
- CTF 보안 워크벤치: `http://127.0.0.1:8080/workbench/`
