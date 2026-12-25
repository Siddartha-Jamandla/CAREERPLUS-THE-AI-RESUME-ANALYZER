export function getScoreColor(score: number) {
  if (score >= 80) return { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', badge: 'bg-emerald-100 text-emerald-800' };
  if (score >= 65) return { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-100 text-amber-800' };
  return { text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200', badge: 'bg-rose-100 text-rose-800' };
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1] || '';
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
  });
}

export function copyToClipboard(text: string): Promise<boolean> {
  return navigator.clipboard.writeText(text)
    .then(() => true)
    .catch(() => false);
}

/**
 * Ensures numeric duration/estimate values always display an explicit unit (e.g. "20-30" -> "20-30 Hours").
 */
export function formatDurationWithUnit(value?: string, defaultUnit: string = 'Hours'): string {
  const raw = (value || '').trim();
  if (!raw) return `TBD`;
  if (/[a-zA-Z]/.test(raw)) return raw;
  return `${raw} ${defaultUnit}`;
}

/**
 * Produces grammatically correct experience phrasing (avoids "0 years of hands-on experience").
 */
export function formatExperiencePhrase(yearsRaw?: string, role?: string): string {
  const raw = (yearsRaw || '').trim();
  const lower = raw.toLowerCase();
  const roleLower = (role || '').toLowerCase();

  if (!raw || lower === '0' || lower === '0 years' || lower === '0 year' || lower.startsWith('0 ') || lower.includes('fresher') || lower.includes('none') || lower.includes('entry')) {
    if (roleLower.includes('intern') || roleLower.includes('student') || lower.includes('student')) {
      return 'academic, coursework, and project experience';
    }
    return 'foundational project and coursework experience';
  }
  if (lower.includes('student') || lower.includes('intern')) {
    return raw.toLowerCase().includes('experience') ? raw : `${raw} experience`;
  }
  if (/^1(\s*year|\s*yr)?$/i.test(raw)) {
    return '1 year of experience';
  }
  if (/^\d+(\.\d+)?(\+)?$/.test(raw)) {
    return `${raw} years of experience`;
  }
  if (lower.includes('experience')) {
    return raw;
  }
  return `${raw} of experience`;
}

/**
 * Detects whether a role title or experience string represents a student, intern, fresher, or entry-level candidate.
 */
export function isInternOrEntryLevel(role?: string, yearsRaw?: string): boolean {
  const combined = `${role || ''} ${yearsRaw || ''}`.toLowerCase();
  return (
    combined.includes('intern') ||
    combined.includes('student') ||
    combined.includes('fresher') ||
    combined.includes('entry') ||
    combined.includes('graduate') ||
    combined.includes('trainee') ||
    /\b0(\.\d+)?\s*(yr|year)/.test(combined) ||
    /^(0|0\.0)$/.test((yearsRaw || '').trim())
  );
}

