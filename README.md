# K-POP 걸그룹 아카이브 — 데스크톱 앱 + PWA

`src/` 한 곳이 화면·데이터의 원본입니다. 같은 파일을 PWA(웹)와 Electron(설치형)이 함께 씁니다.

| 구성 | 내용 |
|---|---|
| `src/index.html`, `src/data.js` | 아카이브 본체 (아티팩트에서 가져온 판) |
| `src/fonts*`, `src/fonts.css` | Noto Sans KR(가변), Black Han Sans 로컬 번들 (SIL OFL 1.1) |
| `src/manifest.webmanifest`, `src/sw.js` | PWA. 첫 방문 뒤 전부 캐시되어 오프라인으로 열림 |
| `electron/main.js` | Electron 창 (contextIsolation 켬, nodeIntegration 끔, 바깥 링크는 기본 브라우저) |
| `.github/workflows/` | `pages.yml` (PWA 배포), `release.yml` (v* 태그 → 윈도우 설치 파일·맥 dmg) |

## 내용 갱신하기
`src/index.html` / `src/data.js`를 교체하고 `main`에 푸시하면 Pages가 자동 배포합니다. 서비스워커 캐시 버전은 파일 내용 해시라서 폰은 다음 접속 때 자동으로 새 판을 받습니다.

## 폰 홈 화면에 추가
- 안드로이드(크롬): 주소 접속 → 메뉴 → "앱 설치" 또는 "홈 화면에 추가"
- 아이폰(사파리): 공유 → "홈 화면에 추가"

## 데스크톱 앱 만들기
- 태그를 올리면 자동 빌드: `git tag v1.0.0 && git push origin v1.0.0` → Releases에 `.exe`, `.dmg`
- 내 PC에서 바로 실행: `npm ci && npm start`
- 서명하지 않은 빌드라 첫 실행 때 윈도우 SmartScreen / 맥 Gatekeeper 경고가 뜹니다. (윈도우: "추가 정보 → 실행", 맥: 우클릭 → 열기)

## 검사
`npm run check` (문법·파일 존재·외부 웹폰트 참조 없음), `npm run smoke` (Electron 창 렌더링 시험).

## 알아둘 점
멤버 사진은 각 기기·브라우저의 `localStorage`에만 저장되어 PC 앱, 폰, 브라우저 사이에 공유되지 않습니다.

## 라이선스
앱 코드는 비공개 용도. 번들한 글꼴은 SIL OFL 1.1 (`src/fonts/LICENSE-*.txt`), Electron·electron-builder는 MIT.
