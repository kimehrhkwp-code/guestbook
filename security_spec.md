# 오두막 게시판 Security Specification

## Data Invariants
1. No authentication is required by explicit product requirement.
2. No PII (email, phone, address, IP, user ID) is collected or stored in Firestore.
3. Every document in `/posts/{postId}` MUST have:
   - `title`: non-empty string, trimmed length 1..100 characters.
   - `name`: non-empty string, trimmed length 1..40 characters.
   - `content`: non-empty string, trimmed length 1..3000 characters.
   - `createdAt`: exact server timestamp (`request.time`).
   - Exact key allowlist: `['title', 'name', 'content', 'createdAt']` (no shadow fields).
4. Document IDs MUST match `^[a-zA-Z0-9_-]{1,128}$`.
5. Posts are strictly append-only from clients: `update` and `delete` are denied (`if false`).
6. All other paths in the database are denied by default catch-all.

## Dirty Dozen Malicious Payloads (All Must Fail with PERMISSION_DENIED)
1. Shadow field injection: `{ title: "안내", name: "민수", content: "반가워요", createdAt: serverTimestamp(), isAdmin: true }`
2. Missing title: `{ name: "민수", content: "반가워요", createdAt: serverTimestamp() }`
3. Missing name: `{ title: "안내", content: "반가워요", createdAt: serverTimestamp() }`
4. Missing content: `{ title: "안내", name: "민수", createdAt: serverTimestamp() }`
5. Missing createdAt: `{ title: "안내", name: "민수", content: "반가워요" }`
6. Empty or whitespace-only title: `{ title: "   ", name: "민수", content: "반가워요", createdAt: serverTimestamp() }`
7. Title too long (101+ chars): `{ title: "가".repeat(101), name: "민수", content: "반가워요", createdAt: serverTimestamp() }`
8. Author name too long (41+ chars): `{ title: "안내", name: "가".repeat(41), content: "반가워요", createdAt: serverTimestamp() }`
9. Content too long (3001+ chars): `{ title: "안내", name: "민수", content: "가".repeat(3001), createdAt: serverTimestamp() }`
10. Spoofed client timestamp: `{ title: "안내", name: "민수", content: "반가워요", createdAt: Timestamp.fromDate(new Date("2099-01-01")) }`
11. Wrong field type: `{ title: 123, name: ["민수"], content: {}, createdAt: serverTimestamp() }`
12. Unauthorized mutation: `updateDoc` or `deleteDoc` on an existing `/posts/{postId}` document.
