# Portfolio Firebase Security Specification

## 1. Data Invariants
1. **Default-Deny Catch-All**: Every path outside `/creativeLikes`, `/stats/overview`, and `/cloneChats` is denied for both reads and writes.
2. **Owner/Admin Isolation on Chat Logs**: Only the verified portfolio owner (`faheemui635@gmail.com` with `email_verified == true`) can `get`, `list`, or `delete` `/cloneChats/{sessionId}` documents so visitor prompts are never exposed to other visitors.
3. **Deterministic Creative Like Keys**: Every `/creativeLikes/{likeId}` document ID must match `projectId + '__' + string(fileIndex)` and pass `isValidId()`.
4. **Monotonic Counter Transitions**:
   - `creativeLikes.count` starts at `1` on create and may only step by `+1` or `-1` (never below `0`).
   - `stats/overview` counters may only step by `+1` (`totalChatSessions`, `totalChatMessages`) or `±1` (`totalLikes`, never below `0`).
   - `cloneChats.messageCount` starts at `1` on create and may only increment by `+1` per update (capped at `200`).
5. **Immutable Origin Fields**: `projectId`, `fileIndex`, `sessionId`, `firstPrompt`, `deviceType`, and `createdAt` cannot be modified after creation.
6. **Strict Server Timestamps**: Every `createdAt` and `updatedAt` field must equal `request.time`.
7. **Zero Shadow Fields**: `create` enforces `hasAll` + `hasOnly`; `update` enforces `affectedKeys().hasOnly(...)` per action branch and calls the standalone `isValid[Entity]()` helper first.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Public chat scraping**: Unauthenticated `list` on `/cloneChats` -> DENIED.
2. **Email spoofing**: Signed-in user with `email: "faheemui635@gmail.com"` and `email_verified: false` reading `/cloneChats` -> DENIED.
3. **Non-admin read**: Signed-in user with `email: "stranger@example.com"` reading `/cloneChats` -> DENIED.
4. **Shadow field on like create**: `{ projectId: "graphic-ecoline", fileIndex: 0, label: "Shirt", count: 1, updatedAt: SERVER_TIME, isVerified: true }` -> DENIED.
5. **Count inflation on like update**: `{ count: 99999, updatedAt: SERVER_TIME }` on `/creativeLikes/graphic-ecoline__0` -> DENIED.
6. **Negative like count**: `{ count: -1, updatedAt: SERVER_TIME }` -> DENIED.
7. **Forged deterministic ID**: Create `/creativeLikes/fake-doc-id` with `projectId: "graphic-ecoline", fileIndex: 0` -> DENIED.
8. **ID poisoning**: Create `/cloneChats/` with 200-character junk ID containing spaces/symbols -> DENIED.
9. **Client timestamp forgery**: Create `/cloneChats/{id}` with `createdAt: "2020-01-01T00:00:00Z"` -> DENIED.
10. **Immutable field overwrite**: Update `/cloneChats/{id}` changing `firstPrompt` or `createdAt` -> DENIED.
11. **Oversized prompt payload**: Create `/cloneChats/{id}` with `firstPrompt` length `301` -> DENIED.
12. **Arbitrary stats jump**: Update `/stats/overview` setting `totalChatSessions: 500` -> DENIED.
