## 1. 정적 서빙 설정

- [x] 1.1 `public/` 디렉토리 생성 및 Express 앱에 정적 파일 서빙 미들웨어 추가
- [x] 1.2 `publish/theme.js`를 참고해 `public/theme.js`에 공용 디자인 토큰/스타일 상수 작성 (stateBar 데모 코드는 제외)
- [x] 1.3 공용 fetch 래퍼(`public/api.js`) 작성 (credentials: "include", JSON 처리, 에러 처리)

## 2. 로그인 / 회원가입 화면

- [x] 2.1 `public/login.html` 작성 (로그인/회원가입 토글 폼, publish/login.html 스타일 재사용)
- [x] 2.2 로그인 제출 시 `POST /auth/login` 연동, 성공 시 보드로 이동, 실패 시 공통 오류 메시지 표시
- [x] 2.3 회원가입 제출 시 `POST /auth/register` 연동, 성공 시 보드로 이동, 중복 이메일/약한 비밀번호 오류 메시지 분기

## 3. 작업 보드 화면

- [x] 3.1 `public/board.html` 작성 (todo/in-progress/done 3컬럼 레이아웃, publish/kanban.html 스타일 재사용)
- [x] 3.2 페이지 로드시 `GET /tasks` 호출, 401이면 로그인 화면으로 리다이렉트, 성공시 상태별 컬럼에 렌더링, 빈 컬럼 안내 표시
- [x] 3.3 작업 추가 폼 구현: 제목 입력 후 `POST /tasks` 호출, 빈 제목은 요청 없이 안내만 표시
- [x] 3.4 작업 상태 변경 구현: 드래그 앤 드롭 + 카드별 "다음 상태로" 버튼으로 `PATCH /tasks/:id/status` 호출
- [x] 3.5 작업 상세/수정 모달 구현: 제목/설명 수정 후 `PATCH /tasks/:id` 호출
- [x] 3.6 작업 삭제 구현: 확인 후 `DELETE /tasks/:id` 호출, 성공 시 카드 제거
- [x] 3.7 로그아웃 버튼 구현: `POST /auth/logout` 호출 후 로그인 화면으로 이동

## 4. 연결 및 검증

- [x] 4.1 백엔드 앱 진입점에서 정적 파일 서빙과 API 라우터가 함께 동작하도록 배선
- [x] 4.2 개발 서버를 띄운 상태에서 로그인 → 작업 생성 → 상태 변경 → 수정 → 삭제 → 로그아웃 전체 흐름을 수동으로 확인
- [x] 4.3 README에 프론트엔드 접속 경로와 사용법 섹션 추가
