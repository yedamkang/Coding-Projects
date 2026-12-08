# RE : STORY — 우리는 이야기를 팝니다

사연이 담긴 물건을, 그 이야기를 이어 갈 다음 주인에게 보내는 플랫폼의 인터랙티브 프로토타입입니다.
2026-2 서비스 플랫폼 디자인 · Team 1

| 페이지 | 경로 | 내용 |
| --- | --- | --- |
| 랜딩 | `/` | 두 프로토타입으로 들어가는 첫 화면 |
| 모바일 앱 | `/app/` | 온보딩, 홈, 탐색, 사연 카드, 입양 신청, 가족 동의, 촬영, AI 인터뷰, 가격, 새 주인 고르기, 세대 커뮤니티, 마이 |
| 샵인샵 키오스크 | `/kiosk/` | 1080 × 1920 세로 화면. 360° 촬영 → AI 인터뷰 → 가격 측정 → 보내는 방법(입양 / 바로 판매 / 보관·온라인 전시 / 기증) → 꼬리표 출력 |

## 써 보는 법

- **앱**: 왼쪽 패널의 바로가기 버튼으로 원하는 화면에 바로 갈 수 있어요. 주소 뒤에 `#home`, `#story`처럼 화면 id를 붙여도 돼요. 화면 폭이 500px 이하면 폰 프레임 없이 전체 화면으로 보여요.
- **키오스크**: 화면을 눌러 진행해요. "음성 안내"는 브라우저 TTS로 실제로 읽어 주고, 30초 동안 손대지 않으면 처음 화면으로 돌아가요.

## 로컬에서 실행

빌드 과정이 없는 정적 사이트(HTML · CSS · JS)예요.

```bash
cd restory
python3 -m http.server 8000
# http://localhost:8000 접속
```

## GitHub Pages로 올리기

```bash
git init
git add .
git commit -m "RE:STORY 프로토타입"
git branch -M main
git remote add origin https://github.com/<아이디>/<저장소>.git
git push -u origin main
```

그다음 저장소의 **Settings → Pages → Branch: `main` / `(root)` → Save**를 누르면 몇 분 뒤 `https://<아이디>.github.io/<저장소>/`에서 열려요.

## 폴더 구조

```
restory/
├─ index.html          랜딩
├─ app/index.html      모바일 앱
├─ kiosk/index.html    키오스크
└─ assets/
   ├─ css/  base.css · app.css · kiosk.css
   ├─ js/   icons.js · app.js · kiosk.js
   └─ img/  캐릭터와 물건 사진
```
