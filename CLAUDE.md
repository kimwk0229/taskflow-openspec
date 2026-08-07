# CLAUDE.md

이 파일은 이 저장소에서 작업할 때 Claude Code(claude.ai/code)에게 제공되는 가이드입니다.

## 프로젝트 개요

TaskFlow는 작업 관리 MVP입니다: 사용자 인증 + 작업(Task) CRUD를 제공하는 Node.js/TypeScript/Express/Prisma(PostgreSQL) REST API와, 같은 오리진에서 서빙되는 정적 HTML/CSS/JS 프론트엔드로 구성됩니다. `docs/`에는 기획 PDF가, `publish/`에는 퍼블리싱 팀이 만든 추가 정적 목업(팀 선택, 채팅)이 있는데 아직 대응하는 백엔드가 없어 현재 구현 범위에서 제외되어 있습니다.

## 명령어

- `npm install` — 의존성 설치
- `.env.example`을 `.env`로 복사하고 `DATABASE_URL` / `JWT_SECRET` 값 설정
- `npm run prisma:generate` — 스키마 변경 후 Prisma 클라이언트 재생성
- `npm run prisma:migrate` — 개발용 마이그레이션 생성/적용 (`prisma migrate dev`)
- `npm run dev` — 핫 리로드로 API 실행 (`tsx watch src/index.ts`), 기본 포트는 `PORT`(기본값 3000)
- `npm run build` — TypeScript를 `dist/`로 컴파일 (`tsc -p tsconfig.json`)
- `npm start` — 컴파일된 서버 실행 (`node dist/index.js`)
- `npm test` — Vitest 스위트 실행 (`vitest run`); 각 테스트 케이스 전에 `User`/`Task` 테이블을 비우므로(`tests/setup.ts` 참고) `DATABASE_URL`이 가리키는 실제 PostgreSQL 데이터베이스가 필요함. 테스트들이 하나의 DB를 공유하기 때문에 `vitest.config.ts`에서 `fileParallelism: false`로 설정되어 있음
- 단일 테스트 파일 실행: `npx vitest run tests/auth.test.ts`
- API용 Swagger UI는 `http://localhost:3000/docs`에서 제공됨 (소스: `openapi.yaml`, `src/app.ts`에서 `yamljs`로 로드)

## 아키텍처

- `src/app.ts`가 Express 앱을 구성함: JSON 바디 파싱, `cookie-parser`, `openapi.yaml` 기반 `/docs` Swagger UI, `/auth` 및 `/tasks` 라우터, `/health` 헬스체크, 마지막으로 `public/` 정적 파일 서빙(프론트엔드와 API가 오리진/쿠키를 공유하도록 함).
- `src/index.ts` — `createApp()`으로 만든 앱을 실행하는 프로세스 진입점.
- 인증은 서버 사이드 세션이 아니라 HTTP-only 쿠키에 담긴 무상태(stateless) JWT 방식임:
  - `src/lib/jwt.ts`가 `JWT_SECRET`을 이용해 JWT(`{ userId }`, 유효기간 7일)를 서명/검증함.
  - `src/middleware/auth.ts`(`requireAuth`)가 `taskflow_session` 쿠키를 읽어 검증하고 `req.userId`를 설정함; 인증이 필요한 라우트는 쿠키를 직접 읽지 말고 이 미들웨어를 사용할 것.
  - `src/lib/password.ts`는 bcrypt 해싱/검증과 최소 비밀번호 길이 체크를 감싸는 모듈.
  - `src/routes/auth.ts`가 회원가입/로그인/로그아웃 시 `taskflow_session` 쿠키를 발급/무효화함.
- `src/routes/tasks.ts`는 `req.userId`로 범위가 제한된 작업 CRUD를 구현함(선택적 `?status=` 필터가 있는 목록 조회, 생성, 제목/설명 수정, 상태 변경, 삭제). 작업 상태는 Prisma enum `TaskStatus`(`todo` / `in_progress` / `done`)이며, API와 쿠키 명세에서는 외부적으로 하이픈이 들어간 `in-progress`를 사용하므로 상태 전환 관련 코드를 만질 때는 라우트/스키마에서 이 매핑이 일관되게 유지되는지 확인할 것.
- `src/lib/prisma.ts`는 단일 공유 `PrismaClient` 인스턴스를 export함 — 새 클라이언트를 만들지 말고 이 import를 사용할 것.
- `prisma/schema.prisma`는 `User`(1) —< `Task`(다수) 관계를 정의하며, 사용자 삭제 시 연쇄 삭제(cascade)됨.
- 프론트엔드(`public/`)는 별도 빌드 도구 없는 순수 HTML/CSS/JS임: `login.html`(회원가입/로그인)과 `board.html`(드래그 앤 드롭 및 상태 진행 버튼이 있는 칸반 보드)이 `public/api.js`를 통해 API를 호출하며 같은 오리진의 세션 쿠키에 의존함. 인증되지 않은 상태로 `board.html`에 접근하면 `login.html`로 리다이렉트됨.

## 스펙 기반 워크플로우 (OpenSpec)

이 프로젝트는 OpenSpec(`openspec/config.yaml`, schema: `spec-driven`)을 사용하여 코드를 작성하기 전에 작업을 스펙과 변경 제안(change proposal)으로 관리합니다. 작업은 `.claude/commands/opsx/` 아래의 슬래시 명령어를 통해 이루어지며, `.claude/skills/`의 skill들이 이를 뒷받침합니다.

- `/opsx:propose "<아이디어>"` — 새로운 변경 제안 작성 (skill: `openspec-propose`)
- `/opsx:explore` — 제안 전에 현재 스펙/코드베이스 조사 (skill: `openspec-explore`)
- `/opsx:update` — 기존 제안된 변경 사항 수정 (skill: `openspec-update-change`)
- `/opsx:apply` — 승인된 변경 사항 구현 (skill: `openspec-apply-change`)
- `/opsx:sync` — 구현 후 스펙 동기화 (skill: `openspec-sync-specs`)
- `/opsx:archive` — 완료된 변경 사항 보관 (skill: `openspec-archive-change`)

구조:
- `openspec/specs/` — 현재 승인되어 확정된 시스템 스펙 (`task-management`, `user-auth`, `web-client`)
- `openspec/changes/` — 진행 중인 변경 제안 (보통 각 제안마다 proposal/spec/tasks 문서를 가짐)
- `openspec/changes/archive/` — 완료되어 활성 대기열에서 제거된 변경 사항
- `openspec/config.yaml` — 제안/스펙/작업 작성 시 AI에게 제공되는 프로젝트 컨텍스트와 아티팩트별 규칙; 현재는 모든 필드가 주석 처리되어 비어 있음

이 저장소에서 기능 구현을 요청받으면, 사용자가 명시적으로 간단한 일회성 변경을 요청하지 않는 한 코드를 임의로 수정하기보다 propose → apply → sync → archive 흐름을 따르는 것을 우선합니다.
