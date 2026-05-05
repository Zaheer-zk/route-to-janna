export const activeLiveClassStatuses = ["SCHEDULED", "LIVE"] as const;

type LiveClassTiming = {
  endsAt: Date | null;
  startsAt: Date;
  status: string;
};

export function getLiveClassJoinState(
  liveClass: LiveClassTiming,
  options: { now?: Date; privileged?: boolean } = {},
) {
  const now = options.now ?? new Date();

  if (liveClass.status === "CANCELLED") {
    return { canJoin: false, label: "Cancelled" };
  }

  if (liveClass.status === "COMPLETED") {
    return { canJoin: false, label: "Completed" };
  }

  if (options.privileged) {
    return { canJoin: true, label: "Open Zoom" };
  }

  const opensAt = new Date(liveClass.startsAt.getTime() - 15 * 60_000);
  const closesAt =
    liveClass.endsAt ?? new Date(liveClass.startsAt.getTime() + 2 * 60 * 60_000);

  if (now < opensAt) {
    return { canJoin: false, label: "Join opens 15 min before start" };
  }

  if (now > closesAt) {
    return { canJoin: false, label: "Class window closed" };
  }

  return { canJoin: true, label: "Join class" };
}

export function getLiveClassTimeLabel(startsAt: Date, now = new Date()) {
  const diffMs = startsAt.getTime() - now.getTime();
  const absMinutes = Math.max(1, Math.round(Math.abs(diffMs) / 60_000));

  if (Math.abs(diffMs) < 60_000) {
    return "Starting now";
  }

  if (diffMs < 0) {
    if (absMinutes < 60) {
      return `Started ${absMinutes} min ago`;
    }

    return `Started ${Math.round(absMinutes / 60)} hr ago`;
  }

  if (absMinutes < 60) {
    return `Starts in ${absMinutes} min`;
  }

  if (absMinutes < 24 * 60) {
    return `Starts in ${Math.round(absMinutes / 60)} hr`;
  }

  return `Starts in ${Math.round(absMinutes / (24 * 60))} days`;
}
