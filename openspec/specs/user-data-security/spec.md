# user-data-security Specification

## Purpose

Defines owner-scoped Firestore access, validated document operations, immutable test attempts, and local emulator verification foundations.

## Requirements

### Requirement: Owner-scoped Firestore access

Firestore rules MUST require authentication and enforce `request.auth.uid == uid` for every user document path. Rules MUST validate allowed document fields and operations and deny access to unmodeled paths.

#### Scenario: Cross-user access

- **WHEN** an authenticated user reads or writes another UID's data
- **THEN** Firestore rules deny the operation

### Requirement: Immutable test attempts

Test attempt creation MUST validate ownership, matching document/attempt IDs, non-empty versioned content version, required fields, and an exact allowed field set. Updates MUST be explicitly denied; deletes MUST follow the documented account deletion policy.

#### Scenario: Attempt update

- **WHEN** a client attempts to update an existing test attempt
- **THEN** the scoped rule `allow update: if false` denies the operation

#### Scenario: Invalid attempt creation

- **WHEN** attempt identity, content version, required fields, or field allowlist validation fails
- **THEN** the create is denied

### Requirement: Emulator-first rule verification

The repository MUST provide a local Emulator Suite configuration and tests that do not require production credentials.

#### Scenario: Verify rules locally

- **WHEN** compatible local Java tooling is available
- **THEN** Firestore rules tests run against the local emulator without a live Firebase project
