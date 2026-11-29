# 걸어서 캐시 속으로 · Walk into Cash

**2026-2 모바일서비스디자인 기말 프로젝트 — 인터랙티브 프로토타입**
**2026 Fall, Mobile Service Design — Final Project Interactive Prototype**

캐시워크(Cashwalk)를 바탕으로 한 리디자인 콘셉트예요. 실제 서비스와는 관계없는 학생 프로젝트예요.
A redesign concept based on the walking-reward app Cashwalk. This is a student project and is not affiliated with the actual service.

---

## 바로 보기 · How to View

| | 한국어 | English |
|---|---|---|
| **온라인** | GitHub Pages가 켜져 있으면 아래 링크로 폰·PC 어디서든 열려요. | If GitHub Pages is enabled, open the link below on any phone or computer. |
| **내 컴퓨터** | 폴더를 받은 뒤 `index.html`을 더블클릭하세요. | Download the folder and double-click `index.html`. |

> 🔗 `https://yedamkang.github.io/Coding-Projects/26-2%20MobileServiceDesign/msd-final-prototype/`

- **시작 화면은 잠금화면**이에요. 알림을 누르면 앱으로 들어가요.
  The prototype **starts on the lock screen**. Tap the notification to enter the app.
- PC에서는 왼쪽에 **화면 바로가기 목록**이 나와요. 원하는 화면으로 바로 이동할 수 있어요.
  On desktop, a **screen index** appears on the left so you can jump to any screen.
- 주소 끝에 `#화면id`를 붙이면 그 화면부터 시작해요. 예: `index.html#home`
  Add `#screen-id` to the URL to start on a specific screen, e.g. `index.html#home`.
- 가로로 넘기는 카드는 폰에서는 손가락으로, PC에서는 마우스로 끌거나 휠을 굴려서 넘겨요.
  Horizontal card rows scroll by swipe on mobile, or by drag / mouse wheel on desktop.
- 인터넷 없이도 똑같이 보여요. 글꼴과 이미지가 모두 폴더 안에 들어 있어요.
  Works offline. All fonts and images are included in the folder.

---

## 디자인 콘셉트 · Design Concept

걷기를 "하루 캐시 적립"이 아니라 **내가 고른 보상을 향해 걸어가는 경험**으로 바꾸는 것이 목표예요. 세 가지 디자인 전략(DE)으로 나눴어요.
The goal is to turn walking from "collecting daily cash" into **walking toward a reward you chose yourself**. The concept is organized into three design strategies (DE).

| | 한국어 | English |
|---|---|---|
| **DE1** | **목표 선택형 보상** — 보상과 하루 걸음 수를 고르면 받을 날짜가 계산되고, 홈의 컵이 걸음만큼 차올라요. | **Goal-based rewards** — Pick a reward and a daily step goal. The app calculates when you'll get it, and the cup on the home screen fills up as you walk. |
| **DE2** | **맥락형 걷기 유도** — 점심시간·공강 같은 "틈새 시간"에 잠금화면 알림으로 짧은 산책을 제안하고, 지도에서 코스를 골라 바로 걸어요. | **Context-aware nudges** — During gap times such as lunch or a free period, a lock-screen notification suggests a short walk, and you pick a route on the map. |
| **DE3** | **감정 기반 습관 유지와 목적형 커뮤니티** — 연속 기록이 끊겨도 짧은 산책으로 복구할 수 있고, 걷기 성향을 보여 주며, 챌린지·동네 커뮤니티로 이어져요. | **Emotion-based habit keeping & purpose-driven community** — A broken streak can be restored with a short walk. The app shows your walking style and connects you to challenges and a neighborhood community. |

---

## 화면 구성 · Screens (46)

iPhone 16 (393 × 852) 기준이에요. 화면 순서는 Figma "온보딩" 섹션과 "키스크린 완성" 섹션의 배치 순서를 따라요. 산책 제안 팝업은 DE2에 있어요.
Built for iPhone 16 (393 × 852). Screen order follows the Figma "Onboarding" and "Key screens" sections. The walk-suggestion popup belongs to DE2.

| 그룹 · Group | 화면 · Screens |
|---|---|
| **온보딩 · Onboarding** | 시작(워키 소개) · 첫 목표 보상 선택 · 걸음 수 · 확인 · 목표가 생겼어요 · 홈 설정 안내(코치마크) |
| **DE1 · 목표 선택형 보상** | 홈 · 홈(다른 보상: 뉴욕 치즈 피스) · 홈(오늘 걸음 달성) · 설정 · 쿠폰함 · 교환 완료 · 목표 보상 선택 · 걸음 수 · 확인 · 목표가 생겼어요 · 오늘의 목표 달성 · 최종 목표 달성 · 다음 목표 설정 |
| **DE2 · 맥락형 걷기 유도** | 잠금화면 기본 · 확장 · 산책 제안 · 동네산책 · 틈새워크 설정 · 산책 제안 팝업 · 산책 지도 · 필터 펼침 · 산책 중 · 산책 완료 |
| **DE3 · 감정 기반 습관 유지** | 성장·기록 · 기록 복구 · 복구 완료 · 그래프(시간 · 일별 · 주별 · 월별) · 성장·발견 |
| **DE3 · 목적형 커뮤니티** | 모두의 챌린지 · 챌린지 홈 · 인증샷 촬영 · 인증샷 올리기 · 인증 완료 · 인증 피드 · 인증 상세 · 커뮤니티 오늘의 질문 · 동네생활 |

### 추천 체험 순서 · Suggested Walkthrough
1. **온보딩**: 나의 첫 목표 설정하기 → 보상 → 걸음 수 → 확인 → 목표가 생겼어요 → 홈(설정 안내) · Onboarding → first goal → home
2. **DE1**: 홈 ⚙️ → 설정 → 쿠폰함 → 교환하기 → 교환 완료 / 홈 컵 탭 → 오늘 걸음 달성 → 최종 목표 달성 → 다음 목표
3. **DE2**: 잠금화면 알림 → 확장 → 산책 제안 → 팝업 → 산책 지도(유형을 자연감상·제휴매장으로 바꾸면 지도와 추천 코스가 바뀜) → 산책 중 → 완료
4. **DE3**: 성장 탭 → 기록 → 그래프(시간·일별·주별·월별) → 발견 → 모두의 챌린지 → 챌린지 홈 → 📷 인증샷 → 올리기 → 인증 피드 → 커뮤니티

## 만든 방법 · How It Was Built

- **Figma → MCP → HTML/CSS/JS**: Figma MCP 서버로 화면 구조·위치·글꼴·색을 받아 와서 순수 HTML/CSS/JavaScript로 구현했어요. React·Tailwind 같은 프레임워크는 쓰지 않았어요.
  Layout, positions, fonts, and colors were pulled from Figma through the Figma MCP server and implemented in plain HTML/CSS/JavaScript. No frameworks.
- **Figma와 같은 위치**: 요소마다 Figma 좌표(px)를 그대로 써서 배치하고, Figma 렌더와 화면을 나란히 비교하며 맞췄어요.
  Elements are placed using Figma coordinates (px) and checked side by side against Figma renders.
- **동작하는 부분**: 화면 전환·뒤로 가기, 보상·걸음 수에 따른 목표 날짜 계산, 산책 타이머(시뮬레이션), 연속 달성 달력 애니메이션, 시간대별 걸음 그래프, 가로·세로 스크롤.
  Working interactions: navigation and back, goal date calculation from reward and daily steps, walk timer (simulated), animated streak calendar, hourly step chart, horizontal and vertical scrolling.
- **반응형 맞춤**: 창 크기에 맞춰 폰 화면 전체가 보이게 자동으로 줄어들어요.
  The phone frame scales to fit any window size.

---

## 파일 구성 · Files

```
msd-final-prototype/
├─ index.html   29개 화면 / all 29 screens (각 화면에 주석 / commented per screen)
├─ style.css    디자인 토큰 → 공통 컴포넌트 → 화면별 스타일 / tokens → components → screens
├─ script.js    화면 전환, 목표 계산, 타이머, 달력, 그래프 / navigation, goal math, timer, calendar, chart
├─ images/      일러스트·사진 (팀 Figma 파일) / illustrations & photos from the team Figma file
├─ fonts/       Noto Sans KR · Pretendard · Inter · Lemon
└─ README.md
```

---

## 참고 · Notes

- **기준 날짜 · Reference date**: 2026년 11월 25일(수) · Wed, Nov 25, 2026
- **목표 기간 계산 · Goal math**: 남은 캐시(보상 가격 − 보유 1,600C)를 100보 = 1C로 계산해요 (예: 8,000보 → 43일). · Remaining cash at 100 steps per 1C.
- **산책 중 화면 · Walking screen**: 시간과 걸음 수는 실제 센서가 아니라 1초마다 올라가는 시뮬레이션이에요. · Time and steps are simulated, not from real sensors.
- **범위 밖 기능 · Out of scope**: 혜택·쇼핑 탭, 게시글·답변 상세, 갤러리 등은 누르면 "이번 프로토타입 범위 밖" 안내가 나와요. · Benefits/Shopping tabs, daily/weekly/monthly graph views, and post details show an "out of scope" message.
- **걸음 수 선택 세 번째 옵션 · Steps option 3**: 하루 약 1시간 20분·24일 기준에 맞춰 10,000보로 표기했어요. · Shown as 10,000 steps to match "about 1 h 20 min/day, 24 days".
- **글꼴 · Fonts**: Noto Sans KR, Pretendard, Inter, Lemon — 모두 SIL Open Font License · all under the SIL Open Font License. 용량을 줄이려고 이 프로토타입에 쓰인 글자만 넣었어요. · Subset to the characters used in this prototype.
- **이미지 · Images**: 팀 Figma 파일에 있던 일러스트와 사진을 1x 렌더로 잘라 써서, 레티나 화면에서는 조금 흐릴 수 있어요. · Cropped from 1x Figma renders, so they may look slightly soft on Retina screens.
