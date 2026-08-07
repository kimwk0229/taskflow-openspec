## 1. 프로젝트 셋업

- [x] 1.1 Node.js/TypeScript 프로젝트 초기화 (package.json, tsconfig.json)
- [x] 1.2 Express, Prisma, bcrypt, JWT 의존성 추가
- [x] 1.3 PostgreSQL 연결과 초기 스키마(User, Task 모델)로 Prisma 설정
- [x] 1.4 환경 변수 설정 (DB 연결 문자열, JWT 시크릿)

## 2. 사용자 인증

- [x] 2.1 비밀번호 해싱 유틸리티 구현 (bcrypt)
- [x] 2.2 이메일 중복 및 비밀번호 강도 검증을 포함한 POST /auth/register 엔드포인트 구현
- [x] 2.3 HTTP-only 쿠키에 서명된 JWT를 발급하는 POST /auth/login 엔드포인트 구현
- [x] 2.4 세션 쿠키를 삭제하는 POST /auth/logout 엔드포인트 구현
- [x] 2.5 유효한 세션이 없으면 요청을 거부하는 인증 미들웨어 구현
- [x] 2.6 회원가입, 로그인, 로그아웃, 미인증 접근 시나리오에 대한 테스트 작성

## 3. 작업 관리

- [x] 3.1 POST /tasks 엔드포인트 구현 (생성 시 기본 상태 "todo", 제목 필수)
- [x] 3.2 인증된 사용자로 범위가 한정되고 선택적 상태 필터를 지원하는 GET /tasks 엔드포인트 구현
- [x] 3.3 소유권 검사를 포함한 제목/설명 수정용 PATCH /tasks/:id 엔드포인트 구현
- [x] 3.4 상태 값이 todo/in-progress/done 중 하나인지 검증하는 PATCH /tasks/:id/status 엔드포인트 구현
- [x] 3.5 소유권 검사를 포함한 DELETE /tasks/:id 엔드포인트 구현
- [x] 3.6 작업 CRUD, 상태 전환, 필터링, 타 사용자 소유권 거부에 대한 테스트 작성

## 4. 연결 및 검증

- [x] 4.1 라우터와 미들웨어를 Express 앱 진입점에 연결
- [x] 4.2 전체 테스트 스위트를 실행하고 모든 스펙 시나리오가 커버되는지 확인
- [x] 4.3 설정 방법과 사용 가능한 엔드포인트를 설명하는 최소한의 README 섹션 추가
- [x] 4.4 OpenAPI 스펙을 작성하고 Swagger UI를 /docs 경로에 노출
