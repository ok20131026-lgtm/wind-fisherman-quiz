# Wind & Fisherman Interactive Quiz 배포 안내

## 핵심
카카오톡에서 링크 클릭 시 바로 퀴즈 화면이 열리려면 `index.html` 파일을 그대로 보내는 것이 아니라 HTTPS 웹주소로 배포해야 합니다.

## Codex에 시킬 일
`CODEX_PROMPT_그대로_붙여넣기.txt` 내용을 Codex에 그대로 붙여넣어 실행하세요.

## Vercel 권장 설정
- Build Command: `npm run build`
- Output Directory: `dist`
- 환경변수 선택:
  - `PUBLIC_URL`: 최종 배포 URL. 처음 배포 후 생성된 URL을 넣고 재배포하면 가장 안정적입니다.
  - `KAKAO_JS_KEY`: 카카오디벨로퍼스 JavaScript 앱 키. 카카오 공유 버튼을 실제로 쓰려면 필요합니다.

## GitHub Pages 설정
- 저장소 Settings → Pages → Source를 GitHub Actions로 설정하세요.
- Repository Variables에 `PUBLIC_URL`을 추가하세요.
- Repository Secrets에 `KAKAO_JS_KEY`를 추가하세요. 선택사항입니다.

## 카카오톡에서 바로 열리게 하는 최소 조건
1. HTTPS 배포 URL이 있어야 합니다.
2. 그 URL을 카카오톡 메시지에 붙여 보내면 됩니다.
3. 상대방이 링크를 누르면 퀴즈 화면이 바로 열립니다.

## 카카오 공유 버튼까지 작동시키는 추가 조건
1. 카카오디벨로퍼스에서 앱 생성
2. JavaScript 앱 키 확인
3. 플랫폼 > Web 사이트 도메인 등록
4. 카카오톡 공유 > 제품 링크 웹 도메인 등록
5. `KAKAO_JS_KEY` 환경변수에 키 입력 후 재배포
