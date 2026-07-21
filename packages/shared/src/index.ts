export type PhaseStatus = "not_started" | "in_progress" | "complete";

export const workspaceName = "bluepanda-chat-agent" as const;

export function describePhase(status: PhaseStatus): string {
  return `Phase status: ${status}`;
}
