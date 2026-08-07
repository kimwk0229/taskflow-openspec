# CLAUDE.md

이 파일은 이 저장소에서 작업할 때 Claude Code(claude.ai/code)에게 제공되는 가이드입니다.

## 프로젝트 현황

이 저장소에는 현재 애플리케이션 코드가 없으며, 방금 `openspec init`을 실행하여 만들어진 OpenSpec 스펙 기반 개발 스캐폴드만 존재합니다. 빌드, 린트, 테스트 도구는 아직 없습니다. `docs/`와 `publish/` 디렉토리는 존재하지만 비어 있습니다. 실제 코드와 도구가 추가되면 이 파일을 업데이트해야 합니다.

## 스펙 기반 워크플로우 (OpenSpec)

이 프로젝트는 OpenSpec(`openspec/config.yaml`, schema: `spec-driven`)을 사용하여 코드를 작성하기 전에 작업을 스펙과 변경 제안(change proposal)으로 관리합니다. 작업은 `.claude/commands/opsx/` 아래의 슬래시 명령어를 통해 이루어지며, `.claude/skills/`의 skill들이 이를 뒷받침합니다.

- `/opsx:propose "<아이디어>"` — 새로운 변경 제안 작성 (skill: `openspec-propose`)
- `/opsx:explore` — 제안 전에 현재 스펙/코드베이스 조사 (skill: `openspec-explore`)
- `/opsx:update` — 기존 제안된 변경 사항 수정 (skill: `openspec-update-change`)
- `/opsx:apply` — 승인된 변경 사항 구현 (skill: `openspec-apply-change`)
- `/opsx:sync` — 구현 후 스펙 동기화 (skill: `openspec-sync-specs`)
- `/opsx:archive` — 완료된 변경 사항 보관 (skill: `openspec-archive-change`)

구조:
- `openspec/specs/` — 현재 승인되어 확정된 시스템 스펙
- `openspec/changes/` — 진행 중인 변경 제안 (보통 각 제안마다 proposal/spec/tasks 문서를 가짐)
- `openspec/changes/archive/` — 완료되어 활성 대기열에서 제거된 변경 사항
- `openspec/config.yaml` — 제안/스펙/작업 작성 시 AI에게 제공되는 프로젝트 컨텍스트와 아티팩트별 규칙; 현재는 모든 필드가 주석 처리되어 비어 있음 — 프로젝트가 구체화되면 기술 스택과 컨벤션을 여기에 채워 넣을 것

이 저장소에서 기능 구현을 요청받으면, 사용자가 명시적으로 간단한 일회성 변경을 요청하지 않는 한 코드를 임의로 수정하기보다 propose → apply → sync → archive 흐름을 따르는 것을 우선합니다.
