## Purpose

인증된 사용자가 자신의 작업을 생성, 조회, 수정, 삭제할 수 있게 하고, 각 작업을 단순한 상태 라이프사이클로 추적할 수 있게 합니다.

## ADDED Requirements

### Requirement: Task Creation
시스템은 인증된 사용자가 최소한 제목을 가진, 자신이 소유한 작업을 생성할 수 있도록 SHALL 지원해야 한다.

#### Scenario: Successful creation
- **WHEN** 인증된 사용자가 비어 있지 않은 제목으로 새 작업을 제출하면
- **THEN** 시스템은 작업을 생성하고 상태를 "todo"로 지정하며 요청한 사용자와 연결한다

#### Scenario: Missing title rejected
- **WHEN** 인증된 사용자가 제목 없이 새 작업을 제출하면
- **THEN** 시스템은 유효성 검증 오류와 함께 요청을 거부한다

### Requirement: Task Listing and Filtering
시스템은 인증된 사용자가 자신이 소유한 작업만, 선택적으로 상태로 필터링하여 조회할 수 있도록 SHALL 지원해야 한다.

#### Scenario: List all own tasks
- **WHEN** 인증된 사용자가 필터 없이 자신의 작업 목록을 요청하면
- **THEN** 시스템은 해당 사용자가 소유한 모든 작업을 반환하며 다른 사용자가 소유한 작업은 반환하지 않는다

#### Scenario: Filter by status
- **WHEN** 인증된 사용자가 상태 필터와 함께 자신의 작업 목록을 요청하면
- **THEN** 시스템은 주어진 상태와 일치하는 해당 사용자의 작업만 반환한다

### Requirement: Task Update
시스템은 인증된 사용자가 자신이 소유한 작업의 제목이나 설명을 수정할 수 있도록 SHALL 지원해야 한다.

#### Scenario: Successful update
- **WHEN** 인증된 사용자가 자신이 소유한 작업의 제목이나 설명을 수정하면
- **THEN** 시스템은 변경 사항을 저장하고 수정된 작업을 반환한다

#### Scenario: Update another user's task denied
- **WHEN** 인증된 사용자가 다른 사용자가 소유한 작업을 수정하려고 시도하면
- **THEN** 시스템은 작업을 수정하지 않고 요청을 거부한다

### Requirement: Task Status Transition
시스템은 인증된 사용자가 자신이 소유한 작업의 상태를 todo, in-progress, done 중 하나로 변경할 수 있도록 SHALL 지원해야 한다.

#### Scenario: Successful status change
- **WHEN** 인증된 사용자가 자신이 소유한 작업의 상태를 유효한 값으로 설정하면
- **THEN** 시스템은 해당 작업의 상태를 그에 맞게 갱신한다

#### Scenario: Invalid status rejected
- **WHEN** 인증된 사용자가 작업의 상태를 todo, in-progress, done 이외의 값으로 설정하려고 시도하면
- **THEN** 시스템은 유효성 검증 오류와 함께 요청을 거부한다

### Requirement: Task Deletion
시스템은 인증된 사용자가 자신이 소유한 작업을 삭제할 수 있도록 SHALL 지원해야 한다.

#### Scenario: Successful deletion
- **WHEN** 인증된 사용자가 자신이 소유한 작업을 삭제하면
- **THEN** 시스템은 해당 작업을 제거하여 더 이상 그 사용자의 작업 목록에 나타나지 않게 한다

#### Scenario: Delete another user's task denied
- **WHEN** 인증된 사용자가 다른 사용자가 소유한 작업을 삭제하려고 시도하면
- **THEN** 시스템은 작업을 삭제하지 않고 요청을 거부한다
