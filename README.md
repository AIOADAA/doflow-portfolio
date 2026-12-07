# DoFlow(도플로우) B2B 포트폴리오 & 오픈소스 보안 쇼케이스

별도 빌드 도구 없이 **GitHub Pages**에 바로 올릴 수 있는 단일 정적 웹사이트입니다.

## 파일 구성
- `index.html` — 시맨틱 HTML5 랜딩 페이지 (Hero / 대표 구축 사례 3종 / 안전 납품 원칙 / 패키지·진행 절차 / 문의·푸터)
- `styles.css` — Anti-Slop 에디토리얼/엔지니어링 스튜디오 스타일시트 (`Pretendard` + `JetBrains Mono`)
- `app.js` — 사례 탭 전환, `skill-audit-guard` JSON 감사 리포트 샘플 뷰어(PASS/WARN/BLOCK), 문의 양식 생성기
- `config.js` — 크몽·이메일·GitHub 링크 상수 파일 (배포 전 이 파일만 수정하면 전체 링크 자동 반영)
- `.nojekyll` — GitHub Pages 정적 파일 그대로 서빙하기 위한 설정 파일

## 1. 링크 교체 (`config.js`)
`config.js` 안의 `links.kmong`, `links.email`, `links.github`, `links.skillAuditGuardRepo` 값을 실제 주소로 수정하세요.

## 2. 로컬 미리보기 실행 방법
```powershell
cd C:\Users\dohye\Projects\doflow-portfolio
python -m http.server 8080
```
브라우저에서 `http://127.0.0.1:8080` 으로 접속하면 바로 확인할 수 있습니다.

## 3. GitHub Pages 배포 방법
1. 새 GitHub 저장소(예: `doflow-portfolio` 또는 `<username>.github.io`)를 생성하고 이 폴더의 파일 전체(`.nojekyll` 포함)를 `main` 브랜치에 푸시합니다.
2. GitHub 저장소 **Settings → Pages → Build and deployment**에서 `Source: Deploy from a branch`, `Branch: main / (root)`를 선택 후 저장합니다.
3. 약 1~2분 뒤 발급된 GitHub Pages URL에서 바로 확인할 수 있습니다.
