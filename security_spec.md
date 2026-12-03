# Security Specification — Boekentasmaatje

## 1. Data Invariants
1. **Universal Read, Verified Author Write**: Any visitor opening the URL can read (`get` and `list`) materials in `/shared_materials/{materialId}` where `isShared == true` (no PII stored).
2. **Identity Integrity**: Creating a document in `/shared_materials/{materialId}` requires a verified Google sign-in (`request.auth != null && request.auth.token.email_verified == true`) and `incoming().authorUid == request.auth.uid`.
3. **Strict Schema & Bounds**: Every document must contain only the 11 allowlisted fields (`id`, `label`, `subtitle`, `category`, `icon`, `accent`, `coverImage`, `authorUid`, `authorName`, `isShared`, `createdAt`), with `id == materialId`, bounded string sizes (`coverImage.size() <= 150000`), valid enums, and server-enforced `createdAt == request.time`.
4. **Immutable Ownership**: Updates can only be performed by the original `authorUid` or a verified admin, cannot alter `id`, `authorUid`, `isShared`, or `createdAt`, and must satisfy `affectedKeys().hasOnly(['label', 'subtitle', 'category', 'icon', 'accent', 'coverImage'])`.
5. **Admin Isolation**: `/admins/{adminUid}` is read-only to the matching user or existing admin and never client-writable.

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/shared_materials/item_1`.
2. Unverified email (`email_verified == false`) write to `/shared_materials/item_1`.
3. Spoofed `authorUid` (`authorUid != request.auth.uid`) on create.
4. Shadow field injection (`isAdmin: true` or `extraField: "x"`) on create.
5. Oversized `coverImage` (> 150,000 chars) Denial-of-Wallet payload.
6. Client-forged `createdAt` timestamp (`createdAt != request.time`).
7. Mismatched `id` field (`incoming().id != materialId`) or invalid regex characters in `materialId` (`../bad`).
8. Invalid `category` or `accent` enum value (`category: "hacked"`).
9. Update by a different non-admin user attempting to overwrite another teacher's material.
10. Update attempting to mutate immutable fields (`authorUid` or `createdAt`).
11. Delete by a different non-admin user.
12. Client attempt to write to `/admins/{uid}` to escalate privileges.
