export function calculateStreak(logDates: string[]): number {
  if (!logDates || logDates.length === 0) return 0;

  const uniqueDates = [...new Set(logDates)].sort().reverse();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (uniqueDates[0] !== today && uniqueDates[0] !== yesterday) {
    return 0;
  }

  let streak = 1;
  for (let i = 0; i < uniqueDates.length - 1; i++) {
    const current = new Date(uniqueDates[i]);
    const next = new Date(uniqueDates[i + 1]);
    const diffDays = Math.floor(
      (current.getTime() - next.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 1) {
      streak += 1;
    } else {
      break;
    }
  }

  return streak;
}

export function calculateAverageIntensity(episodes: { intensity: number }[]): number {
  if (!episodes || episodes.length === 0) return 0;
  const sum = episodes.reduce((acc, ep) => acc + ep.intensity, 0);
  return Math.round((sum / episodes.length) * 10) / 10;
}
