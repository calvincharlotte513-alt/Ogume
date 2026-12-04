# Ogume Digital Heritage Platform — Security Specification

## 1. Data Invariants
1. **Role & Privilege Isolation**: No user may self-assign `super_admin`, `editor`, `historian`, or `contributor` on profile creation; new registrations are locked to `role == 'member'`. Only a verified `super_admin` may promote or demote user roles.
2. **Submission Moderation Gate**: Community submissions to `/memory_submissions/{submissionId}` must enter with `approvalStatus == 'pending'`, `submitterUid == request.auth.uid`, and `correctionRequested == false`. Unapproved submissions are readable only by their submitter and editorial staff.
3. **PII Isolation**: Email addresses in `/user_profiles/{userId}` are readable strictly by the profile owner and verified `super_admin` accounts. Public collections contain zero personal email addresses or phone numbers.
4. **Immutable Ownership & Timestamps**: `createdAt` and ownership UIDs (`uid`, `submitterUid`, `createdByUid`) are immutable after creation, and write timestamps must match `request.time`.
5. **Draft Protection**: Unpublished articles, museum exhibits, and documentary records (`status == 'draft'`) are hidden from public queries and visible only to editorial staff.

## 2. Adversarial Test Vectors ("Dirty Dozen")
1. Self-promotion payload creating `/user_profiles/{uid}` with `role: 'super_admin'`. -> `PERMISSION_DENIED`
2. Profile update attempting to escalate `role` from `'member'` to `'editor'`. -> `PERMISSION_DENIED`
3. Unverified email account (`email_verified: false`) attempting admin spoofing. -> `PERMISSION_DENIED`
4. Shadow field injection (`isVerified: true`) on `/memory_submissions` creation. -> `PERMISSION_DENIED`
5. Pre-approved community submission (`approvalStatus: 'approved'`) sent by a non-staff user. -> `PERMISSION_DENIED`
6. Ownership spoofing (`submitterUid: 'other-uid'`) on `/memory_submissions` creation. -> `PERMISSION_DENIED`
7. Oversized string (>128 chars) or invalid characters in document ID path. -> `PERMISSION_DENIED`
8. Unauthenticated or non-staff user attempting to publish an article in `/articles`. -> `PERMISSION_DENIED`
9. Submitter attempting to approve their own `/memory_submissions` item via `update`. -> `PERMISSION_DENIED`
10. Blanket `list` query on `/user_profiles` by a non-admin user. -> `PERMISSION_DENIED`
11. Unauthenticated read attempt on a `status: 'draft'` museum exhibit. -> `PERMISSION_DENIED`
12. Client-forged `createdAt` timestamp not equal to `request.time`. -> `PERMISSION_DENIED`
