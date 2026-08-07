## Why

TaskFlow has a working MVP backend (사용자 인증, 작업 CRUD/상태 관리) and static publish 목업(`publish/login.html`, `publish/kanban.html` 등)이 있지만, 이를 실제 백엔드에 연결해 동작하는 웹 프론트엔드는 아직 없습니다. 사용자가 브라우저에서 로그인하고 작업을 관리할 수 있으려면 이 프론트엔드가 필요합니다.

## What Changes

- 로그인/회원가입 화면을 백엔드 `/auth/*` API와 연동하여 실제로 세션을 생성/종료하도록 구현.
- 칸반 보드 화면을 백엔드 `/tasks` API와 연동하여 작업 목록 조회, 생성, 수정, 상태 전환(드래그 또는 버튼), 삭제를 지원.
- 인증되지 않은 사용자가 칸반 보드에 접근하면 로그인 화면으로 이동시키는 클라이언트 라우팅 처리.
- 기존 `publish/` 정적 HTML/CSS/JS 산출물을 기반으로 하며, 팀 선택/채팅 화면은 대응하는 백엔드 기능이 없으므로 이번 범위에서 제외.

## Capabilities

### New Capabilities
- `web-client`: 브라우저에서 로그인/회원가입, 작업 목록 조회/생성/수정/상태전환/삭제를 수행할 수 있는 클라이언트 측 동작을 정의.

### Modified Capabilities
(없음 — 기존 `user-auth`, `task-management` 백엔드 API 계약은 변경하지 않음)

## Impact

- `publish/login.html`, `publish/kanban.html`, `publish/theme.js`를 확장하여 실제 API 호출 로직 추가.
- 백엔드 Express 앱이 정적 파일을 서빙하도록 설정 추가(별도 프론트엔드 서버 없이 동일 오리진에서 제공).
- 기존 백엔드 API나 데이터 모델에는 변경 없음.
