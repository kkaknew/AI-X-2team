# AI 협업 기록 / AI Collaboration Log

작성 원칙: 프롬프트 나열이 아니라 **판단 근거**를 남긴다.
Principle: record your **reasoning**, not just prompts.

사용 도구: Claude (claude.ai 프로젝트 "AI+X", 7주차 강의자료를 컨텍스트로 제공)

---

## [이슈 #_—_] 제목 / Title : 7주차 설계 (아키텍처 다이어그램, ERD, 이슈 목록)

**목표(스펙) / Spec**
- 입력 Input: 7주차 강의자료(계층 분리, Information Hiding, 결합도·응집도), 팀 아이디어 "긍정 도파민 활동(산책, 일기, 명상, 독서, 충분한 수면)을 하면 씨앗에 물을 주고 나무로 키우는 앱"
- 처리 Processing: 표현·로직·데이터 3계층 아키텍처 다이어그램 → 계층 표 → 서버 DB ERD → 이슈 목록과 마일스톤 순서로 요청하고, 팀 결정이 생길 때마다 다시 고쳐 달라고 함
- 출력 Output: 아키텍처 다이어그램(3계층, 모듈 10여 개, 데이터 흐름 화살표), ERD(테이블 6개), 이슈 15개(완료 조건·라벨·마일스톤) 엑셀 파일, `week-07.md`의 계층 표
- 실패 조건 Failure: 계층 사이 의존이 양방향이 되거나, 우리 앱의 활동 인증 방식과 다른 구조가 나오면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- "긍정적인 도파민 활동을 하면 씨앗에 물을 주고 나무로 키우는 앱"의 아키텍처 다이어그램을 그려 달라
- 산책은 기기 건강 데이터 대신 GPS 위치 정보로 인증하도록 바꿔 달라
- 명상은 정해진 클래식 음악이 재생되는 동안 휴대폰 조작이 없으면 인정, 독서는 독후감을 일정 분량 이상 쓰면 인정하도록 반영해 달라
- 일정 기간 활동하지 않으면 나무가 시드는 기능을 다이어그램과 이슈 목록에 넣어 달라
- 앱 DB 테이블 구조를 ERD로, 이슈 목록을 스프레드시트로 만들어 달라

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 활동 인증 규칙을 `활동 인증` 모듈 하나에 숨기는 구조. 인증 기준(거리, 시간, 독후감 분량)은 자주 바뀔 텐데, 바뀌어도 물주기 엔진과 화면은 고치지 않아도 되기 때문 (Information Hiding)
  - `시듦 판정`을 물주기 엔진과 별도 모듈로 둔 것. 물주기는 활동이 있을 때, 시듦은 활동이 없을 때 시간이 지나 동작해서 바뀌는 이유가 다르기 때문
  - GPS 경로 좌표, 일기·독후감 본문은 기기에만 저장하고 서버에는 결과만 올리는 원칙. "수집하지 않은 데이터는 유출될 수 없다"(7주차)와 맞고, 인증에는 결과만 필요하기 때문
  - 마일스톤 2개(MVP 완료 11주차, 실행 패키지 13주차)로 나눈 것. 산책 하나로 기록 → 인증 → 물주기 → 성장이 한 번 끝까지 돌아가는 것을 먼저 만들기 위해
- 수정한 부분과 이유 / Changed, because:
  - 처음 다이어그램은 산책을 기기 건강 데이터(걸음 수)로 인증했는데, GPS 위치 기반으로 바꿈. 팀이 원하는 방식이 GPS였기 때문. 차량 이동을 막는 평균 시속 7km 초과 불인정 규칙도 함께 추가
  - 명상·독서가 처음에는 "타이머" 이슈 하나였는데, 팀이 정한 인증 방식(클래식 음악 재생 중 무조작, 독후감 분량)이 서로 달라 이슈 2개로 나눔
  - 이슈 표 양식을 수업 활동지 양식(번호, 제목, 라벨, 담당, 완료 조건)에 맞게 열 순서를 바꿈
  - 완료 조건의 수치(독후감 200자, 시듦 3일)는 AI가 예시로 넣은 값이라 팀에서 확정해야 함
- 폐기한 부분과 이유 / Rejected, because:
  - 이슈 표의 "상태" 열. 수업 활동지 양식에 없고, 상태는 GitHub 이슈에서 관리하면 되기 때문

**검증 방법 / How it was verified**
- 계층 표의 "의존하지 않는 것" 칸을 채우며 다이어그램의 화살표가 표현 → 로직 → 데이터 한 방향인지 확인
- 이슈 완료 조건마다 "테스트나 화면으로 확인할 수 있는가"를 팀원과 함께 검토하고, 담당자를 나눠 `week-07.md`에 직접 옮겨 적음

---

## [이슈 #_3_] 제목 / Title : [1] 프로젝트 초기설정

GitHub 이슈 #3 (활동지 번호 1), PR #1, #2

**목표(스펙) / Spec**
- 입력 Input: 7주차 계층 표와 이슈 목록, 팀 저장소 `kkaknew/AI-X-2team`
- 처리 Processing: AI가 저장소에 3계층 폴더 구조와 빈 앱을 만들어 브랜치에 올리고 PR을 엶 → 팀원이 로컬에서 설치·실행해 확인 → 오류가 나면 화면을 보여 주고 함께 고침
- 출력 Output: `src/presentation`, `src/logic`, `src/data` 3계층 폴더와 모듈 빈 파일, 하단 탭 3개가 있는 빈 앱, 계층 규칙 테스트, `CLAUDE.md`, `ETHICS.md`, `README.md`, `.gitignore`
- 실패 조건 Failure: 앱이 휴대폰에서 실행되지 않거나, 3계층 폴더 구조가 없으면 실패 (완료 조건: 표현·로직·데이터 3계층 폴더 구조가 있고, 빈 앱이 빌드·실행된다)

**요청한 프롬프트 요지 / Prompt (summary)**
- 프로젝트 초기설정은 어떻게 해야 하는지 알려 달라
- GitHub 저장소에 연결해서 직접 올려 달라
- 팀원이 Node.js를 쓰니 Flutter 대신 Node.js 기반으로 해 달라
- 실행 중 나온 오류 화면을 보여 주며 해결 방법을 물어봄 (npm 실행 정책, 테스트 실패, 다른 폴더에서 실행, 패키지 미설치)
- 조원들이 실행할 수 있게 정리해서 올려 달라

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - React Native(Expo) + TypeScript. 팀원이 Node.js에 익숙하고, 휴대폰의 Expo Go 앱만 있으면 Android Studio 없이 바로 실행해 볼 수 있기 때문
  - 계층 의존 방향을 검사하는 테스트(`architecture.test.ts`). AI 에이전트가 여러 파일을 한꺼번에 고치다 계층을 넘는 import를 넣어도 테스트에서 잡을 수 있기 때문 (7주차 "에이전트가 안전하게 일할 수 있는 경계")
  - `CLAUDE.md`에 아키텍처, 인증 규칙, 개인정보 원칙, 작업 규칙을 적은 것. 다음 이슈부터 AI에게 같은 설명을 반복하지 않고 컨텍스트로 줄 수 있기 때문 (2주차 Context Engineering)
  - `README.md`의 조원 실행 안내와 "자주 나오는 문제" 표. 실제로 겪은 오류를 그대로 정리해서 다른 조원이 같은 곳에서 막히지 않게 하기 위해
- 수정한 부분과 이유 / Changed, because:
  - 기술 스택을 Flutter에서 Expo로 변경. 처음 AI가 제안한 Flutter는 팀원들이 써 본 적이 없고 Flutter SDK와 Android Studio 설치가 필요했기 때문
  - Expo 버전을 SDK 54에서 58로 올림. AI가 작성한 버전으로는 휴대폰의 최신 Expo Go 앱에서 열리지 않을 수 있어서 `npx expo install expo@latest`로 맞춤
  - 계층 규칙 테스트를 jest(jest-expo)에서 Node.js 내장 테스트 러너로 바꿈. jest-expo가 `expo-modules-core`를 찾지 못해 테스트가 실행되지 않았는데, 이 테스트는 파일의 import 줄만 읽어서 무거운 도구가 필요 없었기 때문
  - `expo-splash-screen` 패키지 추가. 실행 중 미설치 오류가 나서 추가했고, AI 환경에서는 패키지 설치가 막혀 있어 `package-lock.json`은 로컬에서 갱신해 올림
- 폐기한 부분과 이유 / Rejected, because:
  - Flutter로 만든 첫 번째 커밋. 위 기술 스택 변경으로 사용하지 않음 (이력에는 남아 있음)
  - jest, jest-expo 의존성. 위 테스트 변경으로 제거
  - npm 설치 후 안내된 `npm audit fix --force`. Expo가 맞춰 둔 패키지 버전이 깨질 수 있어 실행하지 않음

**검증 방법 / How it was verified**
- 로컬(Windows, Visual Studio 터미널)에서 `npm install` 후 `npm test` 실행 → 계층 규칙 테스트 4개 통과 (`pass 4`, `fail 0`)
- `npx expo start` 후 휴대폰 Expo Go 앱으로 QR 코드를 찍어 하단 탭 3개가 있는 화면이 뜨고 탭 이동이 되는 것을 확인 → 완료 조건 충족
- PR #1, #2에서 변경 파일을 확인한 뒤 직접 merge, `git pull`로 main이 최신 상태인지 확인

---
## [이슈 #_7_] 제목 / Title : [5] 물주기

GitHub 이슈 #7 (활동지 번호 5)

**목표(스펙) / Spec**
- 입력 Input: 이슈 완료 조건, `CLAUDE.md`(3계층 규칙, "WateringEngine은 인증된 활동 1건만 받는다"), #4 DB 스키마(`growth_stages`, `trees`), #6 활동 인증 결과(`verified`)
- 처리 Processing: AI에게 물주기 로직과 테스트 초안을 요청하고, 생성된 파일을 로컬에서 테스트한 뒤 직접 커밋·PR
- 출력 Output: `src/logic/WateringEngine.ts`, `src/data/TreeRepository.ts`(인터페이스), `src/data/SqliteTreeRepository.ts`(SQLite 구현), `src/__tests__/WateringEngine.test.ts`
- 실패 조건 Failure: 인증 1건당 보상만큼 물이 쌓이지 않거나, 기준량에 도달해도 단계가 바뀌지 않으면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 이슈 5번 물주기를 만들어 달라. GitHub에는 내가 직접 올릴 수 있게 파일로 달라

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 물주기 엔진이 활동 종류를 모르고 `verified`와 `waterReward`만 받는 구조. `CLAUDE.md`의 계층 규칙대로 인증 규칙이 바뀌어도 물주기는 고칠 필요가 없기 때문
  - 단계 기준량을 코드가 아니라 DB(`growth_stages.water_required`)에서 읽는 것. 팀이 수치를 확정하면 DB만 바꾸면 되기 때문
  - 물을 줄 때 `last_watered_at`을 저장하는 것. 시듦 판정(#17)에서 그대로 쓸 수 있기 때문
  - SQLite 구현이 expo-sqlite를 직접 import하지 않고 필요한 메서드만 받는 구조. Node 내장 SQLite로 같은 SQL을 테스트할 수 있기 때문
- 수정한 부분과 이유 / Changed, because:
  - 기존 `WateringEngine` 뼈대는 `ActivityRepository`도 받았는데 물주기에는 필요 없어 `TreeRepository`만 받도록 바꿈
  - 마지막 단계 도달 시 완료 처리·새 씨앗은 #16 이슈 범위라, 여기서는 `isFinalStage`로 알려주기만 함
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- 로컬에서 `npm test` 실행: 물주기 테스트 14개 포함 전체 54개 통과 (`pass 54`, `fail 0`)
- 완료 조건 대응 테스트: "인증 1건당 보상만큼 물이 쌓인다", "기준량(10)에 딱 도달하면 새싹으로 바뀐다", "씨앗 → 새싹 → 묘목 → 어린 나무 → 나무 순서로 자란다"
- 팀에서 정할 것: 시든 나무에 물을 주면 회복되는지(#17과 함께 결정)

---
## [이슈 #_8_] 제목 / Title : [6] 활동 기록 화면

GitHub 이슈 #8 (활동지 번호 6)

**목표(스펙) / Spec**
- 입력 Input: 이슈 완료 조건, `CLAUDE.md`(3계층 규칙: 화면은 데이터 계층을 직접 부르지 않는다), #6 활동 인증 규칙(`ActivityVerifier`), #5 GPS 산책(`LocationRepository`), #7 물주기(`WateringEngine`)
- 처리 Processing: AI에게 활동 기록 화면과 테스트 초안을 요청하고, 휴대폰(Expo Go)에서 실행해 본 뒤 직접 커밋·PR
- 출력 Output: `src/presentation/ActivityScreen.tsx`, `src/logic/ActivityRecorder.ts`, `src/__tests__/ActivityRecorder.test.ts`, `src/data/database.ts`(`getActivityType` 추가), `src/App.tsx`(조립)
- 실패 조건 Failure: 활동 5종 중 기록할 수 없는 것이 있거나, 인증 성공·실패 결과가 화면에 표시되지 않으면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 이슈 6번 활동 기록 화면을 만들어 달라. GitHub에는 내가 직접 올릴 것이니 코드는 올리지 말 것

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 화면이 DB·GPS를 직접 부르지 않고 로직 계층의 `ActivityRecorder`만 쓰는 구조. architecture 테스트(표현 → 데이터 직접 import 금지)를 지키기 때문
  - 인증 기준 수치를 화면이 모르고 `ActivityVerifier`의 결과(`verified`, `reasons`)만 보여주는 것. 기준이 바뀌어도 화면은 고칠 필요가 없기 때문
  - 일기·독후감은 글자 수만 넘기고 본문은 저장하지 않는 것. `ETHICS.md` 원칙과 맞고, 본문 저장은 #10, #12 범위이기 때문
  - 인증되면 `water_reward`만큼 `WateringEngine.water()`로 물을 주는 것. 나무 화면(#9)이 바로 갱신되기 때문
- 수정한 부분과 이유 / Changed, because:
  - 명상은 정해진 클래식 음악 재생이 #11 범위라, 지금은 60초 타이머로 대신하고 조작·앱 이탈 여부만 기록함
  - 수면 시각 입력은 날짜 선택 패키지를 추가하지 않고 "시:분" 글자 입력으로 함
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- `npm test`: `ActivityRecorder` 테스트 포함 전체 76개 통과 (`pass 76`, `fail 0`)
- 완료 조건 대응 테스트: 활동 5종(산책·일기·명상·독서·수면) 각각 인증 성공·실패 결과, "평균 시속 7km 초과 산책은 실패 결과가 나온다", "인증되면 보상만큼 물을 준다"
- 휴대폰(Expo Go)에서 활동 기록 탭 실행 확인: (직접 확인 후 작성)
- 팀에서 정할 것: 기록(activity_logs) 저장은 #14 기록 조회 화면과 함께 붙일지

---
## [이슈 #_13_] 제목 / Title : [11] 수면 기록

GitHub 이슈 #13 (활동지 번호 11)

**목표(스펙) / Spec**
- 입력 Input: 이슈 완료 조건, `CLAUDE.md`(3계층 규칙, 데이터는 기기 SQLite에만 저장), #4 DB 스키마(`activity_logs`), #6 활동 인증 규칙(수면 `min_duration_min`), #8 활동 기록 화면
- 처리 Processing: AI에게 수면 기록 저장과 테스트 초안을 요청하고, 휴대폰(Expo Go)에서 실행해 본 뒤 직접 커밋·PR
- 출력 Output: `src/data/ActivityRepository.ts`(인터페이스), `src/data/SqliteActivityRepository.ts`(SQLite 구현), `src/logic/ActivityRecorder.ts`(`recordSleep`, `sleepPeriod`), `src/presentation/ActivityScreen.tsx`(수면 입력·최근 기록), `src/App.tsx`(조립), `src/__tests__/SleepRecord.test.ts`
- 실패 조건 Failure: 취침·기상 시각이 저장되지 않거나, 기준 시간(7시간) 이상인데 인증되지 않으면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 이슈 11번 수면 기록을 만들어 달라. GitHub에는 내가 직접 올릴 것이니 코드는 올리지 말 것

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - "시:분"으로 입력한 취침·기상 시각을 실제 날짜·시각으로 바꿔 `activity_logs.started_at`, `ended_at`에 저장하는 것. 기록 조회 화면(#14)과 시듦 판정(#17)에서 날짜별로 쓸 수 있기 때문
  - 인증되지 않은 수면도 기록은 남기는 것(`verified = 0`). 완료 조건이 "기록하고, 기준 이상이면 인증"이라 기록과 인증을 나눴기 때문
  - 이미 기록한 잠과 시간이 겹치면 다시 기록하지 않는 것. 같은 잠으로 물을 여러 번 받는 것을 막기 위해
  - 저장소가 expo-sqlite를 직접 import하지 않고 `SqlDatabase`만 받는 구조(#7 `SqliteTreeRepository`와 같은 방식). Node 내장 SQLite로 같은 SQL을 테스트할 수 있기 때문
- 수정한 부분과 이유 / Changed, because:
  - 비어 있던 `ActivityRepository` 인터페이스를 채움. 수면 외 활동(산책·일기 등)도 같은 `addLog`로 저장할 수 있게 했지만, 이번 이슈에서는 수면만 저장함
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- `npm test`: 수면 기록 테스트 14개 포함 전체 104개 통과 (`pass 104`, `fail 0`)
- 완료 조건 대응 테스트: "7시간 이상 자면 인증되고, 취침·기상 시각이 DB에 저장된다", "7시간보다 적게 자면 인증되지 않지만 기록은 남는다", "같은 잠을 다시 기록하면 막고 물도 주지 않는다"
- 휴대폰(Expo Go)에서 활동 기록 → 수면 실행 확인: (직접 확인 후 작성)
- 팀에서 정할 것: 산책·일기 등 다른 활동도 activity_logs에 저장할지(#14 기록 조회 화면과 함께 결정)

---
## [이슈 #_10_] 제목 / Title : [8] 일기 로컬 저장

GitHub 이슈 #10 (활동지 번호 8)

**목표(스펙) / Spec**
- 입력 Input: 이슈 완료 조건, `CLAUDE.md`(개인정보 원칙: 일기 본문은 기기 밖으로 보내지 않는다), 기존 `ActivityRecorder`(#8), 활동 기록 저장소 `ActivityRepository.addLog`(#13)
- 처리 Processing: AI에게 일기 저장 코드와 테스트 초안을 요청하고, 로컬에서 테스트·휴대폰 실행으로 확인한 뒤 직접 커밋·PR
- 출력 Output: 개인 기록 DB 스키마(`localSchema.ts`), `LocalStore` 인터페이스와 SQLite 구현, `ActivityRecorder.recordDiary`, 테스트 11개
- 실패 조건 Failure: 앱 DB(`activity_logs` 등)에 일기 본문이 남거나, 일기를 써도 기록·인증되지 않으면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 이슈 8번 일기 로컬 저장을 만들어 달라. GitHub에는 내가 직접 올릴 수 있게 파일로 달라

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 일기 본문을 앱 DB와 **다른 SQLite 파일**(`dopamine-tree-local.db`)에 저장하는 구조. 같은 DB에 테이블만 따로 두면 나중에 앱 DB를 통째로 공유·백업할 때 본문이 함께 나갈 수 있기 때문
  - `activity_logs`에는 글자 수·인증 여부·받은 물만 남기는 것. 완료 조건의 "작성 여부만 기록"에 맞기 때문
  - 빈 일기는 본문을 저장하지 않되, "작성하지 않음(인증 실패)"은 기록하는 것
  - 테스트에서 앱 DB의 모든 테이블·칸을 뒤져 본문이 없는지 확인하는 방식. 나중에 칸이 추가돼도 본문이 새면 잡히기 때문
- 수정한 부분과 이유 / Changed, because:
  - AI 초안은 활동 기록 저장소를 따로 만들었는데, 조원이 #13(수면 기록)에서 같은 이름의 `SqliteActivityRepository`를 먼저 올려서 그 `addLog`를 쓰도록 바꿈. 같은 일을 하는 코드가 두 개 생기지 않게 하기 위해
  - 글자 수 세는 함수를 로직 계층(`countChars`)에도 둠. 저장하는 쪽과 판정하는 쪽이 같은 기준으로 세야 하기 때문
  - 기존 #4 스키마 테스트("테이블 6개")를 바꾸지 않으려고 앱 DB에 테이블을 추가하지 않음
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- 로컬에서 `npm test` 실행: 일기 테스트 11개 포함 전체 115개 통과 (`pass 115`, `fail 0`)
- 완료 조건 대응 테스트: "일기 본문이 개인 기록 DB에 저장되고 다시 읽을 수 있다", "앱 DB 어디에도 일기 본문이 없다", "activity_logs에 일기 1건, 글자 수, 인증 여부, 받은 물이 남는다"
- 휴대폰(Expo Go)에서 일기를 써서 인증 결과가 표시되는지 확인
- 팀에서 정할 것: 독후감 본문(#12)도 같은 개인 기록 DB에 저장할지, 저장한 일기를 다시 보는 화면이 필요한지

---
## [이슈 #_10_ 후속] 제목 / Title : 일기는 하루 한 번, 물 1

GitHub 이슈 #10 후속 (PR #27 merge 후 휴대폰 확인 중 발견)

**목표(스펙) / Spec**
- 입력 Input: 휴대폰 확인 결과 "앱을 나갔다 들어오면 일기로 다시 인증할 수 있고, 물을 2씩 준다", 팀 결정 "일기는 하루 한 번만 물을 받고, 물은 1만 준다"
- 처리 Processing: AI에게 수정 코드와 테스트를 요청하고, 로컬 테스트·휴대폰 확인 뒤 직접 커밋·PR
- 출력 Output: 일기 보상 1로 바꾸는 마이그레이션, `recordDiary`의 하루 한 번 확인, 화면 안내 문구, 테스트 9개
- 실패 조건 Failure: 같은 날 일기로 물을 두 번 이상 받거나, 앱을 다시 켜면 다시 받을 수 있으면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 일기는 하루에 한 번만 물을 줄 수 있고 물은 1만 줘야 하는데, 지금은 나갔다 들어오면 다시 인증되고 물을 2씩 준다

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 오늘 이미 물을 받았는지를 메모리가 아니라 DB(`activity_logs`)로 확인하는 것. 앱을 껐다 켜도 기록이 남아 있어서 다시 받을 수 없기 때문
  - 두 번째 일기도 본문 저장과 인증은 하고 물만 주지 않는 것. 일기 쓰는 것 자체는 막지 않기 위해
  - 보상 변경을 기존 초기 데이터를 고치지 않고 새 마이그레이션(2번)으로 한 것. 이미 앱을 설치한 휴대폰도 다음 실행 때 1로 바뀌기 때문
  - 날짜는 휴대폰 시간대 기준(자정에 바뀜)
- 수정한 부분과 이유 / Changed, because:
  - (팀 검토 후 작성)
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- `npm test`: 전체 124개 통과 (새 테스트 9개: 보상 1, 같은 날 두 번째는 물 0, 앱 재시작 후에도 물 0, 다음 날 다시 1, 빈 일기는 횟수에 안 들어감 등)
- 휴대폰에서 일기를 두 번 쓰고, 앱을 다시 켠 뒤 또 써서 물이 1만 늘어나는지 확인
- 팀에서 정할 것: 다른 활동(독서, 명상, 산책)도 하루 한 번으로 할지

---
## [이슈 #_13_] 제목 / Title : [11] 수면 기록 — 하루 한 번, 물 1

GitHub 이슈 #13 후속 (팀 결정 반영, #10 일기와 같은 방식)

**목표(스펙) / Spec**
- 입력 Input: 팀 결정("수면은 물 2 → 1, 하루에 여러 번 기록할 수 없게"), #13 수면 기록 코드, #10 일기 하루 한 번 변경(`localDay`, 2번 마이그레이션)
- 처리 Processing: AI에게 이미 그렇게 되어 있는지 먼저 확인하게 하고, 아니면 바꾸도록 요청
- 출력 Output: `src/data/schema.ts`(3번 마이그레이션), `src/logic/ActivityRecorder.ts`(`recordSleep` 하루 한 번), `src/__tests__/SleepRecord.test.ts`, `CLAUDE.md`(수면 인정 기준)
- 실패 조건 Failure: 같은 날 수면을 두 번 기록할 수 있거나, 수면 인증 물이 1이 아니면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 수면 물을 1로 바꾸고 하루에 여러 번 기록할 수 없게. 이미 그렇게 되어 있으면 바꾸지 말 것

**결과에 대한 판단 / Decisions**
- 확인 결과: 물 보상은 2였고, "같은 잠(시간이 겹치는 잠)"만 막고 있어서 밤잠 뒤 낮잠처럼 겹치지 않는 잠은 같은 날 여러 번 기록·물 받기가 가능했음 → 둘 다 변경
- 채택한 부분과 이유 / Accepted, because:
  - 물 보상은 SEED를 고치지 않고 3번 마이그레이션(`UPDATE ... SET water_reward = 1 WHERE code = 'sleep'`)으로 바꿈. #10 일기와 같은 방식이고, 이미 설치된 앱도 다음 실행 때 바뀌기 때문
  - "하루"는 일어난 날짜(휴대폰 시간대) 기준. 11/16 23시~11/17 7시 잠은 11/17의 수면
  - 같은 날 두 번째 수면은 기록 자체를 막음(인증되지 않은 수면을 기록한 날도 포함). 일기와 달리 수면은 두 번째 기록을 남길 이유가 없기 때문
- 수정한 부분과 이유 / Changed, because:
  - 일기(#10)는 "두 번째부터 저장은 하고 물은 0"이지만, 수면은 "두 번째는 기록하지 않음"으로 다르게 함 (팀 확인 필요)
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- `npm test`: 전체 128개 통과 (`pass 128`, `fail 0`)
- 대응 테스트: "같은 날 일어난 잠은 시간이 안 겹쳐도 한 번만 (밤잠 뒤 낮잠은 막는다)", "인증되지 않은 수면을 기록한 날도 다시 기록할 수 없다", "2번까지 적용된 기존 DB도 3번 마이그레이션 뒤 1이 된다"
- 휴대폰(Expo Go)에서 수면을 같은 날 두 번 기록해 두 번째가 막히는지 확인: (직접 확인 후 작성)

---
## [이슈 #___] 제목 / Title : 쓴 일기·독후감 다시 보기

(활동지에 없던 기능. GitHub 이슈를 새로 만들고 번호를 적을 것)

**목표(스펙) / Spec**
- 입력 Input: 휴대폰 확인 중 발견한 문제 "일기나 독후감을 쓴 뒤 어떻게 썼는지 확인할 수가 없다", 기존 개인 기록 DB(`LocalStore.listDiaries`, `listReadings`)
- 처리 Processing: AI에게 화면과 테스트 초안을 요청하고, 로컬 테스트·휴대폰 확인 뒤 직접 커밋·PR
- 출력 Output: 활동 기록 화면의 일기·독서 아래 "지난 일기/독후감" 목록(누르면 펼치기), 독후감 책 제목 입력칸, `ActivityRecorder.recentWritings`, 테스트 8개
- 실패 조건 Failure: 쓴 내용을 앱에서 다시 볼 수 없거나, 본문이 기기 밖(앱 DB 등)으로 옮겨지면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 일기나 독후감은 쓰고 난 후 어떻게 썼는지 확인해야 하는데 확인할 수가 없다

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 목록을 기록 조회 탭(#14, 다른 조원 담당)이 아니라 활동 기록 화면의 일기·독서 아래에 둔 것. 쓰고 바로 확인할 수 있고, 다른 조원 작업과 겹치지 않기 때문
  - 화면이 데이터 계층을 직접 부르지 않고 `ActivityRecorder.recentWritings`를 거치는 것. 계층 규칙(표현 → 로직 → 데이터)을 지키기 위해
  - 목록은 2줄 미리보기, 누르면 전체 내용. 길게 쓴 독후감도 목록이 너무 길어지지 않게
  - 물을 받지 못한 글, 200자가 안 돼 인증되지 않은 독후감도 목록에 보이는 것. 쓴 내용은 모두 다시 볼 수 있어야 하기 때문
  - 독후감에 책 제목 입력칸 추가. 저장 구조(`reading_entries.title`)는 #12에 이미 있었지만 입력칸이 없어 항상 빈 값이었기 때문
- 수정한 부분과 이유 / Changed, because:
  - (팀 검토 후 작성)
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- `npm test`: 전체 149개 통과 (새 테스트 8개, `__tests__/WritingHistory.test.ts`)
- 휴대폰에서 일기·독후감을 쓰고, 아래 목록에 나타나는지와 눌렀을 때 전체 내용이 펼쳐지는지 확인
- 팀에서 정할 것: 지난 글을 고치거나 지우는 기능이 필요한지

---
## [이슈 #_15_] 제목 / Title : [13] 물주기 리마인더

GitHub 이슈 #15 (활동지 번호 13)

**목표(스펙) / Spec**
- 입력 Input: 이슈 완료 조건, `CLAUDE.md`(3계층 규칙, "알림은 서버 푸시가 아니라 기기 로컬 알림"), #4 DB 스키마(`reminders` 테이블), 비어 있던 `PushClient`·`ReminderService`
- 처리 Processing: AI에게 리마인더 설정 화면·저장·알림 예약과 테스트 초안을 요청하고, 휴대폰(Expo Go)에서 알림이 오는지 확인한 뒤 직접 커밋·PR
- 출력 Output: `src/data/PushClient.ts`(인터페이스), `src/data/ExpoPushClient.ts`(expo-notifications 구현), `src/data/ReminderRepository.ts`(reminders 테이블), `src/logic/ReminderService.ts`, `src/presentation/ReminderScreen.tsx`(알림 탭), `src/App.tsx`(조립), `src/package.json`·`src/app.json`(expo-notifications 추가), `src/__tests__/ReminderService.test.ts`
- 실패 조건 Failure: 설정한 시각에 알림이 오지 않거나, 시각을 바꿨는데 예전 시각에도 알림이 오면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 이슈 13번 물주기 리마인더를 만들어 달라. GitHub에는 내가 직접 올릴 것이니 코드는 올리지 말 것

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 서버 푸시 대신 expo-notifications의 "매일 같은 시각" 로컬 알림(DAILY 트리거). 팀 규칙(기기 로컬 알림)과 맞고 서버가 필요 없기 때문
  - 설정은 이미 있던 `reminders` 테이블에 type_id NULL 행 하나로 저장. 스키마를 바꾸지 않아도 되기 때문
  - 알림 id를 하나(`watering-reminder`)로 고정해, 시각을 바꾸면 알림이 두 개 생기지 않고 바뀌게 함
  - 켤 때 알림 권한을 묻고, 거절하면 "켜짐"으로 저장하지 않음. 켜졌다고 보이는데 알림이 안 오는 일이 없게
  - 앱을 켤 때 저장된 설정대로 다시 예약(`restore`)하되 권한은 새로 묻지 않음. 앱을 열자마자 권한 창이 뜨지 않게
  - 화면은 하단 탭에 "알림"을 새로 추가. 다른 사람이 맡은 화면을 고치지 않기 위해
- 수정한 부분과 이유 / Changed, because:
  - 비어 있던 `ReminderService`의 생성자를 `{ push, repo }`로 바꿈 (지금까지 쓰는 곳이 없어 영향 없음)
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- `npm test`: 리마인더 테스트 13개 포함 전체 171개 통과 (`pass 171`, `fail 0`)
- 완료 조건 대응 테스트: "21:30으로 켜면 매일 21시 30분 알림이 예약되고 DB에 저장된다", "시각을 바꾸면 알림도 새 시각으로 바뀐다", "권한을 거절하면 켜진 것으로 저장하지 않는다"
- 휴대폰(Expo Go)에서 알림 시각을 1~2분 뒤로 정해 알림이 오는지 확인: (직접 확인 후 작성)
- 팀에서 정할 것: 오늘 이미 물을 줬으면 그날 알림을 건너뛸지, 시듦 경고(#17) 알림을 같은 화면에서 설정할지

---
## [이슈 #_17_] 제목 / Title : [15] 시듦 판정

GitHub 이슈 #17 (활동지 번호 15)

**목표(스펙) / Spec**
- 입력 Input: 이슈 완료 조건, `CLAUDE.md`(시듦 규칙, 알림은 기기 로컬 알림), `trees.last_watered_at`(#7), 나무 화면의 시듦 안내(#9), 물주기 리마인더의 알림 코드(#15), 나무 완성(#16)
- 처리 Processing: AI에게 시듦 판정·경고 알림 코드와 테스트 초안을 요청하고, 로컬 테스트·휴대폰 확인 뒤 직접 커밋·PR
- 출력 Output: `WiltingChecker`, `ReminderService.syncWiltWarning`, `PushClient.scheduleOnce`, 시든 나무 되살리기(`WateringEngine`), 테스트 26개
- 실패 조건 Failure: 3일이 지나도 시들지 않거나, 나무 화면에 표시되지 않거나, 하루 전 알림이 예약되지 않으면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 이슈 15번 시듦 판정을 만들어 달라. GitHub에는 내가 직접 올릴 수 있게 파일로 달라

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 시듦 판정을 물주기와 따로(`WiltingChecker`) 두고, 앱을 켤 때·앞으로 가져올 때·물을 받았을 때 판정하는 것. 시듦은 "활동이 없을 때 시간이 지나서" 일어나서 물주기와 실행 시점이 다르기 때문 (7주차 아키텍처 설계)
  - 기준을 `last_watered_at`(없으면 `planted_at`)으로 한 것. 하루 한 번 규칙 때문에 물 0인 기록도 있어서, 실제로 물을 받은 시각이 "마지막 인증 활동"에 가장 가깝기 때문
  - 시든 나무가 물을 받으면 다시 자라게 한 것. 나무 화면 안내("활동을 인증해 물을 주세요")와 맞추고, 한 번 시들었다고 처음부터 다시 하게 하면 의욕이 꺾이기 때문
  - 경고 알림을 같은 id로 다시 예약해서 항상 1개만 남기는 것, 문구를 부드럽게 쓴 것 (ETHICS.md)
- 수정한 부분과 이유 / Changed, because:
  - AI 첫 초안은 알림 코드(`PushClient`, `ExpoPushClient`, `ReminderService`)를 새로 만들었는데, 그사이 조원이 #15(물주기 리마인더)에서 같은 파일을 먼저 올려서, 덮어쓰지 않고 조원 코드에 `scheduleOnce`와 `syncWiltWarning`만 추가하도록 다시 만듦. 리마인더 기능이 망가지지 않게 하기 위해
  - 시듦 경고는 알림 권한을 새로 묻지 않도록 함. #15의 `restore()`와 같은 원칙(앱을 켜자마자 권한 창이 뜨지 않게)
  - SQLite `datetime('now')` 값("2026-11-18 03:00:00")을 그대로 `new Date()`에 넣으면 한국 시간으로 읽혀 9시간 어긋나서, `toIso()`로 UTC ISO로 바꿈
- 폐기한 부분과 이유 / Rejected, because:
  - AI 첫 초안의 알림 코드 (위 이유로 조원 코드를 씀)

**검증 방법 / How it was verified**
- `npm test`: 전체 221개 통과 (시듦 테스트 26개, `__tests__/Wilting.test.ts`). 한국 시간대(`TZ=Asia/Seoul`)로도 통과
- 완료 조건 대응 테스트: "마지막 물주기 후 3일이 지나면 시듦으로 바뀌고 DB에 저장된다", "시들면 나무 화면에 안내가 나온다", "시들기 하루 전 시각에 알림을 예약한다"
- 기존 기능과 함께: 물주기 리마인더 예약을 건드리지 않음, 다 자란 나무가 시든 뒤 활동하면 새 씨앗이 자람
- 휴대폰에서 앱이 정상으로 열리고 물주기 알림 설정도 그대로 동작하는지 확인
- 팀에서 정할 것: 시드는 기간(3일), 시든 나무가 물 1번으로 바로 살아나도 되는지, 오래 시들면 나무가 죽는지

---
## [이슈 #___] 제목 / Title : 다 자라지 않은 나무에서도 활동 기록 보기

(활동지에 없던 기능. GitHub 이슈를 새로 만들고 번호를 적을 것)

**목표(스펙) / Spec**
- 입력 Input: 휴대폰 확인 중 발견한 문제 "일기·독후감을 다 자란 나무(열매)에서만 확인할 수 있다", 피그마 디자인 적용 후의 메인 화면과 열매 팝업
- 처리 Processing: AI에게 수정 코드와 테스트를 요청하고, 로컬 테스트·휴대폰 확인 뒤 직접 커밋·PR
- 출력 Output: 메인 화면 "오늘의 활동" 아래 "내 활동 기록" 카드(활동 5종 버튼), 테스트 2개
- 실패 조건 Failure: 나무가 다 자라지 않았거나 시들었을 때 지난 일기·독후감을 메인 화면에서 볼 수 없으면 실패

**요청한 프롬프트 요지 / Prompt (summary)**
- 일기랑 독후감을 다 자란 나무에서만 확인할 수 있는데, 다 자라지 않은 상태에서도 내가 한 활동을 확인할 수 있게 고쳐 달라

**결과에 대한 판단 / Decisions**
- 채택한 부분과 이유 / Accepted, because:
  - 새 화면을 만들지 않고 이미 있는 열매 팝업(일기 달력, 독서 책장, 산책·명상 누적, 수면 달력)을 메인 화면 버튼으로도 열게 한 것. 시안 디자인을 그대로 쓰고, 같은 기록을 두 가지 모양으로 보여주지 않기 위해
  - 카드를 "오늘의 활동" 바로 아래, 나무 상태(자라는 중·다 자람·시듦)와 관계없이 보이게 한 것
  - 일기·독후감 본문은 지금처럼 기기 안 개인 기록 DB에서만 읽음
- 수정한 부분과 이유 / Changed, because:
  - "내 기록" 맨 아래의 접힌 "지난 일기·독후감·수면" 목록은 그대로 두고, 설명 주석만 고침
  - (팀 검토 후 작성)
- 폐기한 부분과 이유 / Rejected, because:
  - (팀 검토 후 작성)

**검증 방법 / How it was verified**
- `npm test`: 전체 304개 통과 (새 테스트 2개, `__tests__/FruitPopup.test.ts`)
- 휴대폰에서 다 자라지 않은 나무 화면의 "내 활동 기록" → 일기·독서를 눌러 쓴 내용이 보이는지 확인

---
(이슈 단위로 반복 / repeat per issue)
