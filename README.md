# TaskFlow

TaskFlow 프로젝트 저장소입니다. 현재는 기획 문서와 퍼블리싱(디자인) 산출물만 있는 초기 단계이며, 애플리케이션 코드는 아직 작성되지 않았습니다.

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
