## Purpose

브라우저에서 TaskFlow 백엔드의 인증 및 작업 관리 API를 사용해 로그인하고 자신의 작업을 관리할 수 있는 클라이언트 동작을 정의합니다.

## ADDED Requirements

### Requirement: Login Page
시스템은 이메일과 비밀번호를 입력해 로그인할 수 있는 화면을 SHALL 제공해야 한다.

#### Scenario: Successful login redirects to the board
- **WHEN** 사용자가 올바른 이메일과 비밀번호를 입력하고 로그인 버튼을 클릭하면
- **THEN** 클라이언트는 세션을 획득하고 작업 보드 화면으로 이동한다

#### Scenario: Failed login shows an error without leaking which field was wrong
- **WHEN** 사용자가 올바르지 않은 이메일/비밀번호 조합을 제출하면
- **THEN** 화면은 어느 항목이 틀렸는지 구분하지 않는 일반적인 오류 메시지를 표시하고 로그인 화면에 머무른다

### Requirement: Registration Page
시스템은 이메일과 비밀번호로 새 계정을 등록할 수 있는 화면을 SHALL 제공해야 한다.

#### Scenario: Successful registration redirects to the board
- **WHEN** 사용자가 미사용 이메일과 정책을 만족하는 비밀번호로 가입을 제출하면
- **THEN** 클라이언트는 세션을 획득하고 작업 보드 화면으로 이동한다

#### Scenario: Duplicate email shows an error
- **WHEN** 사용자가 이미 등록된 이메일로 가입을 제출하면
- **THEN** 화면은 이메일이 이미 사용 중이라는 오류 메시지를 표시한다

#### Scenario: Weak password shows an error
- **WHEN** 사용자가 최소 길이를 만족하지 않는 비밀번호로 가입을 제출하면
- **THEN** 화면은 비밀번호가 너무 짧다는 오류 메시지를 표시한다

### Requirement: Authenticated Route Guard
시스템은 유효한 세션이 없는 사용자가 작업 보드에 접근하면 로그인 화면으로 SHALL 리다이렉트해야 한다.

#### Scenario: Unauthenticated visit redirects to login
- **WHEN** 세션이 없는 사용자가 작업 보드 화면 URL로 직접 접근하면
- **THEN** 클라이언트는 로그인 화면으로 이동시킨다

### Requirement: Task Board View
시스템은 로그인한 사용자의 작업을 상태별(todo, in-progress, done) 컬럼으로 나눈 보드 화면을 SHALL 제공해야 한다.

#### Scenario: Board loads the user's tasks grouped by status
- **WHEN** 인증된 사용자가 작업 보드 화면을 열면
- **THEN** 클라이언트는 해당 사용자의 작업을 조회하여 상태별 컬럼에 표시한다

#### Scenario: Empty column shows an empty state
- **WHEN** 특정 상태에 해당하는 작업이 하나도 없으면
- **THEN** 해당 컬럼은 작업이 없음을 나타내는 안내를 표시한다

### Requirement: Task Creation from the Board
시스템은 보드 화면에서 제목을 입력해 새 작업을 생성할 수 있는 기능을 SHALL 제공해야 한다.

#### Scenario: Creating a task adds it to the todo column
- **WHEN** 사용자가 제목을 입력하고 작업 추가를 제출하면
- **THEN** 클라이언트는 새 작업을 생성 요청하고 성공 시 todo 컬럼에 추가한다

#### Scenario: Empty title is not submitted
- **WHEN** 사용자가 제목 없이 작업 추가를 시도하면
- **THEN** 클라이언트는 요청을 보내지 않고 제목이 필요하다는 안내를 표시한다

### Requirement: Task Status Transition from the Board
시스템은 보드 화면에서 작업의 상태를 다른 컬럼으로 변경할 수 있는 기능을 SHALL 제공해야 한다.

#### Scenario: Moving a task updates its status
- **WHEN** 사용자가 작업을 다른 상태 컬럼으로 이동시키면
- **THEN** 클라이언트는 해당 작업의 상태 변경을 요청하고 성공 시 새 컬럼에 표시한다

### Requirement: Task Editing and Deletion from the Board
시스템은 보드 화면에서 작업의 제목/설명을 수정하거나 작업을 삭제할 수 있는 기능을 SHALL 제공해야 한다.

#### Scenario: Editing a task updates its details
- **WHEN** 사용자가 작업 상세를 열어 제목이나 설명을 수정하고 저장하면
- **THEN** 클라이언트는 변경 사항을 요청하고 성공 시 보드에 반영한다

#### Scenario: Deleting a task removes it from the board
- **WHEN** 사용자가 작업 삭제를 확인하면
- **THEN** 클라이언트는 삭제를 요청하고 성공 시 해당 작업을 보드에서 제거한다

### Requirement: Logout
시스템은 보드 화면에서 로그아웃할 수 있는 기능을 SHALL 제공해야 한다.

#### Scenario: Logging out returns to the login page
- **WHEN** 인증된 사용자가 로그아웃을 클릭하면
- **THEN** 클라이언트는 세션을 종료하고 로그인 화면으로 이동시킨다
