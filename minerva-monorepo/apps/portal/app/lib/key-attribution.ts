/**
 * Pure authorization for assigning a machine key to a member.
 *
 * A key's spend follows `attributed_user_id`, so choosing the assignee is a
 * permission decision: only owners/managers may provision a key for someone
 * else. Operators manage their own machines; viewers cannot own keys at all.
 * Kept pure so both the portal mint route and the device approval route share
 * one rule and it can be unit-tested without Supabase.
 */

export type AssignmentCheck =
  | { ok: true }
  | { ok: false; status: 400 | 403; error: string };

export function checkKeyAssignment(input: {
  callerRole: string;
  callerUserId: string;
  targetUserId: string | null | undefined;
  targetRole: string | null | undefined;
}): AssignmentCheck {
  if (input.callerRole === "viewer") {
    return { ok: false, status: 403, error: "editor role required" };
  }
  if (!input.targetUserId) {
    return { ok: false, status: 400, error: "member not found" };
  }
  if (input.targetRole === "viewer") {
    return { ok: false, status: 403, error: "viewers cannot own a machine key" };
  }
  if (input.callerRole === "operator" && input.targetUserId !== input.callerUserId) {
    return { ok: false, status: 403, error: "operators can only assign keys to themselves" };
  }
  return { ok: true };
}
