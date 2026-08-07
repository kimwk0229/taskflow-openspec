# TaskFlow

TaskFlow 프로젝트 저장소입니다. 기획 문서와 퍼블리싱(디자인) 산출물에 더해, MVP 핵심 백엔드(사용자 인증 + 작업 관리 API)가 포함되어 있습니다.

## 디렉토리 구조

- `docs/` — 기획 문서
  - `TaskFlow_스토리보드.pdf`
  - `TaskFlow_프로그램정의.pdf`
- `publish/` — 퍼블리싱된 정적 HTML 화면
  - `index.html` — 퍼블리싱 파일 목록
  - `login.html` — 로그인 / 회원가입
  - `team.html` — 팀 선택
  - `kanban.html` — 칸반 보드
  - `chat.html` — 채팅
  - `components.html` — 스타일 가이드
  - `theme.js` — 공통 테마 스크립트
- `openspec/` — [OpenSpec](https://github.com/Fission-AI/OpenSpec) 기반 스펙 관리
  - `specs/` — 확정된 스펙
  - `changes/` — 진행 중인 변경 제안
  - `config.yaml` — 프로젝트 컨텍스트 및 아티팩트 규칙
- `CLAUDE.md` — Claude Code용 저장소 가이드

## 개발 워크플로우

이 프로젝트는 OpenSpec의 스펙 기반 워크플로우를 사용합니다. Claude Code에서 다음 슬래시 명령어로 작업을 진행합니다.

- `/opsx:propose "<아이디어>"` — 새 변경 제안 작성
- `/opsx:explore` — 제안 전 스펙/코드 조사
- `/opsx:apply` — 승인된 변경 사항 구현
- `/opsx:sync` — 구현 후 스펙 동기화
- `/opsx:archive` — 완료된 변경 사항 보관

자세한 내용은 `CLAUDE.md`를 참고하세요.

## 백엔드 (MVP 핵심)

Node.js + TypeScript + Express + Prisma(PostgreSQL) 기반 REST API입니다.

### 설정

1. 의존성 설치: `npm install`
2. `.env.example`을 `.env`로 복사하고 `DATABASE_URL`, `JWT_SECRET` 값을 채웁니다.
3. Prisma 클라이언트 생성 및 마이그레이션: `npm run prisma:generate && npm run prisma:migrate`
4. 개발 서버 실행: `npm run dev`

서버가 뜨면 `http://localhost:3000/docs`에서 Swagger UI로 API 문서를 확인할 수 있습니다.

### 엔드포인트

| Method | Path | 설명 |
| --- | --- | --- |
| POST | `/auth/register` | 회원가입 (세션 쿠키 발급) |
| POST | `/auth/login` | 로그인 (세션 쿠키 발급) |
| POST | `/auth/logout` | 로그아웃 (세션 쿠키 무효화) |
| GET | `/tasks` | 내 작업 목록 조회 (`?status=` 필터 지원) |
| POST | `/tasks` | 작업 생성 |
| PATCH | `/tasks/:id` | 작업 제목/설명 수정 |
| PATCH | `/tasks/:id/status` | 작업 상태 전환 (`todo` / `in-progress` / `done`) |
| DELETE | `/tasks/:id` | 작업 삭제 |

인증이 필요한 요청은 로그인/회원가입 시 발급되는 `taskflow_session` HTTP-only 쿠키를 사용합니다.

### 테스트

`npm test`로 실행하며, `.env`의 `DATABASE_URL`이 가리키는 PostgreSQL 데이터베이스가 필요합니다(테스트가 각 케이스 전에 `User`/`Task` 테이블을 비웁니다).

## 프론트엔드 (MVP 핵심)

별도 빌드 도구 없는 정적 HTML/CSS/JS이며, 백엔드 Express 앱이 `public/`을 같은 오리진에서 서빙합니다(쿠키 기반 세션이 그대로 동작).

- `http://localhost:3000/login.html` — 로그인 / 회원가입
- `http://localhost:3000/board.html` — 작업 보드 (todo / in-progress / done). 인증되지 않은 상태로 접근하면 자동으로 로그인 화면으로 이동합니다.

보드 화면에서 작업 생성, 드래그 또는 "다음 상태로" 버튼을 통한 상태 변경, 제목/설명 수정, 삭제, 로그아웃을 수행할 수 있습니다.

`publish/`의 팀 선택·채팅 화면은 대응하는 백엔드 기능이 없어 이번 프론트엔드 구현 범위에서 제외했습니다.
