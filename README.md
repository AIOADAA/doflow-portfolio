# DoFlow(도플로우) B2B 포트폴리오 & 라이브 데모 2종

별도 빌드 도구 없이 **GitHub Pages**에 바로 올릴 수 있는 정적 웹사이트입니다.

## 구성
- `index.html` / `styles.css` / `app.js` — 에디토리얼 스튜디오 톤 메인 포트폴리오 (라이브 데모 2종, 대표 구축 사례 3종, 납품 원칙, 3단계 패키지·4단계 절차, 문의 초안 생성기)
- `demo/` — **라이브 데모 1호:** 100% 로컬 주문·입금 정산 자동 대조기 (UTF-8/EUC-KR CSV/TSV 파싱, 분할입금 합산, 수수료 반영, UTF-8 BOM 다운로드)
- `scanner/` — **라이브 데모 2호:** `SKILL.md` 보안 정적 스캐너 (`skill-audit-guard` 15종 규칙 브라우저 포팅, 샘플 3종, 위험 줄 하이라이트, 심각도 점수·수정 권고안)
- `config.js` — 크몽·이메일·GitHub 링크 상수 관리 파일
- `.nojekyll` — GitHub Pages 정적 파일 서빙용

## 테스트 & 로컬 미리보기
```powershell
cd C:\Users\dohye\Projects\doflow-portfolio

# 스캐너 규칙 단위 테스트 (10종)
node --test scanner/tests/scanner-core.test.js

# 로컬 미리보기 서버 실행
python -m http.server 8080
```
브라우저에서 아래 경로로 바로 확인할 수 있습니다:
- 메인 포트폴리오: `http://127.0.0.1:8080/`
- 정산 자동 대조기: `http://127.0.0.1:8080/demo/`
- SKILL.md 보안 스캐너: `http://127.0.0.1:8080/scanner/`
