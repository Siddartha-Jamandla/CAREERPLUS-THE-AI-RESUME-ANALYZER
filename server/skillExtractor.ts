/**
 * Shared skill extraction, experience-level detection, job title normalization,
 * and calibrated job matching utilities.
 */

export type CareerLevel = 'fresher' | 'junior' | 'mid' | 'senior';

interface SkillPattern {
  canonical: string;
  category: string;
  patterns: RegExp[];
}

const SKILL_DICTIONARY: SkillPattern[] = [
  // Languages
  { canonical: 'Python', category: 'Language', patterns: [/\bpython\s*3?\b/i] },
  { canonical: 'JavaScript', category: 'Language', patterns: [/\bjavascript\b/i, /\bjs\b/i, /\bes6\+?\b/i, /\becmascript\b/i] },
  { canonical: 'TypeScript', category: 'Language', patterns: [/\btypescript\b/i, /\bts\b/i] },
  { canonical: 'HTML', category: 'Frontend', patterns: [/\bhtml\s*5?\b/i] },
  { canonical: 'CSS', category: 'Frontend', patterns: [/\bcss\s*3?\b/i] },
  { canonical: 'SQL', category: 'Database', patterns: [/\bsql\b/i] },
  { canonical: 'PostgreSQL', category: 'Database', patterns: [/\bpostgresql\b/i, /\bpostgres\b/i] },
  { canonical: 'MySQL', category: 'Database', patterns: [/\bmysql\b/i] },
  { canonical: 'SQLite', category: 'Database', patterns: [/\bsqlite\b/i] },
  { canonical: 'MongoDB', category: 'Database', patterns: [/\bmongodb\b/i, /\bmongo\b/i] },
  { canonical: 'Redis', category: 'Database', patterns: [/\bredis\b/i] },
  { canonical: 'Java', category: 'Language', patterns: [/\bjava\b(?!\s*script)/i] },
  { canonical: 'C++', category: 'Language', patterns: [/(?:^|[\s,;|(/])c\+\+(?:$|[\s,;|)/])/i, /\bcpp\b/i] },
  { canonical: 'C#', category: 'Language', patterns: [/(?:^|[\s,;|(/])c#(?:$|[\s,;|)/])/i, /\bcsharp\b/i] },
  { canonical: 'C', category: 'Language', patterns: [/(?:skills?[:\s-][^.\n]*?)\bc\b(?![+#])/i] },
  { canonical: 'Go', category: 'Language', patterns: [/\bgolang\b/i, /(?:^|[\s,;|(/])Go(?:$|[\s,;|)/])/] },
  { canonical: 'Rust', category: 'Language', patterns: [/\brust\b/i] },
  { canonical: 'PHP', category: 'Language', patterns: [/\bphp\b/i] },
  { canonical: 'Ruby', category: 'Language', patterns: [/\bruby\b/i] },
  { canonical: 'Kotlin', category: 'Language', patterns: [/\bkotlin\b/i] },
  { canonical: 'Swift', category: 'Language', patterns: [/\bswift\b/i] },
  { canonical: 'Bash', category: 'Language', patterns: [/\bbash\b/i, /\bshell scripting\b/i] },

  // Frontend
  { canonical: 'React', category: 'Frontend', patterns: [/\breact(?:\.?js|js)?\b/i] },
  { canonical: 'Next.js', category: 'Frontend', patterns: [/\bnext(?:\.?js|js)\b/i] },
  { canonical: 'Vue.js', category: 'Frontend', patterns: [/\bvue(?:\.?js|js)?\b/i] },
  { canonical: 'Angular', category: 'Frontend', patterns: [/\bangular(?:\.?js)?\b/i] },
  { canonical: 'Tailwind CSS', category: 'Frontend', patterns: [/\btailwind(?:\s*css)?\b/i] },
  { canonical: 'Bootstrap', category: 'Frontend', patterns: [/\bbootstrap\b/i] },
  { canonical: 'Redux', category: 'Frontend', patterns: [/\bredux\b/i] },
  { canonical: 'Sass', category: 'Frontend', patterns: [/\bsass\b/i, /\bscss\b/i] },

  // Backend & APIs
  { canonical: 'Node.js', category: 'Backend', patterns: [/\bnode(?:\.?js|js)\b/i] },
  { canonical: 'Express', category: 'Backend', patterns: [/\bexpress(?:\.?js|js)?\b/i] },
  { canonical: 'Django', category: 'Backend', patterns: [/\bdjango\b/i] },
  { canonical: 'Flask', category: 'Backend', patterns: [/\bflask\b/i] },
  { canonical: 'FastAPI', category: 'Backend', patterns: [/\bfastapi\b/i, /\bfast\s+api\b/i] },
  { canonical: 'Spring Boot', category: 'Backend', patterns: [/\bspring\s*boot\b/i] },
  { canonical: 'REST APIs', category: 'Backend', patterns: [/\brest(?:ful)?\s*apis?\b/i] },
  { canonical: 'GraphQL', category: 'Backend', patterns: [/\bgraphql\b/i] },

  // Tools & Version Control
  { canonical: 'Git', category: 'Tool', patterns: [/\bgit\b(?!\s*hub\b|\s*lab\b)/i, /\bgit\s*(?:\/|&|and)\s*github\b/i] },
  { canonical: 'GitHub', category: 'Tool', patterns: [/\bgithub\b/i] },
  { canonical: 'GitLab', category: 'Tool', patterns: [/\bgitlab\b/i] },
  { canonical: 'Docker', category: 'DevOps', patterns: [/\bdocker\b/i] },
  { canonical: 'Kubernetes', category: 'DevOps', patterns: [/\bkubernetes\b/i, /\bk8s\b/i] },
  { canonical: 'AWS', category: 'Cloud', patterns: [/\baws\b/i, /\bamazon web services\b/i] },
  { canonical: 'GCP', category: 'Cloud', patterns: [/\bgcp\b/i, /\bgoogle cloud\b/i] },
  { canonical: 'Azure', category: 'Cloud', patterns: [/\bazure\b/i] },
  { canonical: 'Linux', category: 'Tool', patterns: [/\blinux\b/i] },
  { canonical: 'CI/CD', category: 'DevOps', patterns: [/\bci\s*\/\s*cd\b/i, /\bgithub actions\b/i, /\bjenkins\b/i] },
  { canonical: 'Terraform', category: 'DevOps', patterns: [/\bterraform\b/i] },

  // Data / AI
  { canonical: 'Pandas', category: 'Data/AI', patterns: [/\bpandas\b/i] },
  { canonical: 'NumPy', category: 'Data/AI', patterns: [/\bnumpy\b/i] },
  { canonical: 'Scikit-learn', category: 'Data/AI', patterns: [/\bscikit-?learn\b/i, /\bsklearn\b/i] },
  { canonical: 'TensorFlow', category: 'Data/AI', patterns: [/\btensorflow\b/i] },
  { canonical: 'PyTorch', category: 'Data/AI', patterns: [/\bpytorch\b/i] },
  { canonical: 'Machine Learning', category: 'Data/AI', patterns: [/\bmachine learning\b/i] },
  { canonical: 'Data Analysis', category: 'Data/AI', patterns: [/\bdata analysis\b/i, /\bdata analytics\b/i] },
  { canonical: 'Power BI', category: 'Data/AI', patterns: [/\bpower\s*bi\b/i] },
  { canonical: 'Tableau', category: 'Data/AI', patterns: [/\btableau\b/i] },
  { canonical: 'Excel', category: 'Data/AI', patterns: [/\bexcel\b/i] },

  // Testing & Design
  { canonical: 'Pytest', category: 'Testing', patterns: [/\bpytest\b/i] },
  { canonical: 'Jest', category: 'Testing', patterns: [/\bjest\b/i] },
  { canonical: 'Unit Testing', category: 'Testing', patterns: [/\bunit test(?:ing|s)?\b/i] },
  { canonical: 'Figma', category: 'Design', patterns: [/\bfigma\b/i] },
  { canonical: 'Agile', category: 'Methodology', patterns: [/\bagile\b/i, /\bscrum\b/i] },
];

export interface ExtractedSkillItem {
  skill: string;
  category: string;
}

const ALIAS_MAP: Record<string, string> = {
  js: 'javascript',
  ecmascript: 'javascript',
  'es6+': 'javascript',
  es6: 'javascript',
  ts: 'typescript',
  reactjs: 'react',
  'react.js': 'react',
  nextjs: 'next.js',
  nodejs: 'node.js',
  vuejs: 'vue.js',
  html5: 'html',
  css3: 'css',
  postgres: 'postgresql',
  python3: 'python',
  k8s: 'kubernetes',
  restapi: 'rest apis',
  'rest api': 'rest apis',
  restful: 'rest apis',
  'restful api': 'rest apis',
  'restful apis': 'rest apis',
  sklearn: 'scikit-learn',
};

export function normalizeSkillName(raw: string): string {
  const cleaned = String(raw || '')
    .trim()
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/^[-•*]+\s*/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  if (!cleaned) return '';
  return ALIAS_MAP[cleaned] || cleaned;
}

/**
 * Checks whether a candidate skill matches a target skill (alias + case-insensitive aware).
 */
export function skillsMatch(candidateSkill: string, targetSkill: string): boolean {
  const a = normalizeSkillName(candidateSkill);
  const b = normalizeSkillName(targetSkill);
  if (!a || !b) return false;
  if (a === b) return true;
  // Handle compound strings like "React.js / Next.js" or "Python 3"
  const partsA = a.split(/[/,&+]/).map(s => normalizeSkillName(s)).filter(Boolean);
  const partsB = b.split(/[/,&+]/).map(s => normalizeSkillName(s)).filter(Boolean);
  if (partsA.some(pa => partsB.includes(pa))) return true;
  if (a.length >= 3 && b.length >= 3) {
    const wordReA = new RegExp(`\\b${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const wordReB = new RegExp(`\\b${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (wordReA.test(b) || wordReB.test(a)) return true;
  }
  return false;
}

/**
 * Extracts ALL known technical skills from raw resume text (case-insensitive, comma-list & alias aware).
 */
export function extractSkillsFromText(resumeText: string): ExtractedSkillItem[] {
  if (!resumeText || !resumeText.trim()) return [];
  const foundMap = new Map<string, ExtractedSkillItem>();

  for (const entry of SKILL_DICTIONARY) {
    if (entry.patterns.some((re) => re.test(resumeText))) {
      foundMap.set(entry.canonical.toLowerCase(), {
        skill: entry.canonical,
        category: entry.category,
      });
    }
  }

  // Also parse explicit "Skills: a, b, c" comma/pipe/bullet lines so listed skills aren't missed
  const skillsLines = resumeText.match(/(?:technical\s+)?skills?\s*[:\-]\s*([^\n]+)/gi) || [];
  for (const line of skillsLines) {
    const content = line.replace(/^(?:technical\s+)?skills?\s*[:\-]\s*/i, '');
    const tokens = content.split(/[,|;•/]+/).map((t) => t.trim()).filter(Boolean);
    for (const token of tokens) {
      const norm = normalizeSkillName(token);
      if (!norm || norm.length > 35) continue;
      // Match against canonical dictionary first
      const dictHit = SKILL_DICTIONARY.find((d) =>
        normalizeSkillName(d.canonical) === norm || d.patterns.some((re) => re.test(token))
      );
      if (dictHit) {
        foundMap.set(dictHit.canonical.toLowerCase(), {
          skill: dictHit.canonical,
          category: dictHit.category,
        });
      }
    }
  }

  // Ensure Git is captured if "Git/GitHub" or "Git" appeared explicitly
  if (/\bgit\b/i.test(resumeText) && !foundMap.has('git')) {
    foundMap.set('git', { skill: 'Git', category: 'Tool' });
  }

  return Array.from(foundMap.values());
}

/**
 * Merges AI-detected skills with deterministic regex-extracted skills without duplicates or fake additions.
 */
export function mergeExtractedSkills(aiSkills: string[] = [], resumeText = ''): string[] {
  const fromText = extractSkillsFromText(resumeText).map((s) => s.skill);
  const combined: string[] = [];
  const seen = new Set<string>();

  for (const s of [...fromText, ...(aiSkills || [])]) {
    const raw = String(s || '').trim();
    if (!raw) continue;
    const key = normalizeSkillName(raw);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    combined.push(raw);
  }
  return combined;
}

/**
 * Detects candidate seniority level accurately so freshers/juniors never receive Senior/Staff titles or scores.
 */
export function detectCareerLevel(
  targetRole = '',
  experienceLevel = '',
  resumeText = ''
): CareerLevel {
  const combined = `${targetRole} ${experienceLevel}`.toLowerCase();
  if (/\b(fresher|student|intern|internship|new grad|graduate|entry[\s-]?level|0\s*[-–]?\s*1\s*yr|0\s*years?)\b/.test(combined)) {
    return 'fresher';
  }
  if (/\b(junior|jr\.?|associate|early career|1\s*[-–]?\s*2\s*yr)\b/.test(combined)) {
    return 'junior';
  }
  if (/\b(senior|sr\.?|staff|principal|lead|director|architect|vp|head of|executive|5\+|8\+|10\+)\b/.test(combined)) {
    return 'senior';
  }
  if (/\b(mid[\s-]?level|intermediate|2\s*[-–]?\s*5\s*yr|3\s*[-–]?\s*5\s*yr)\b/.test(combined)) {
    return 'mid';
  }
  // Check resume text if targetRole/expLevel were blank
  const lowerResume = (resumeText || '').toLowerCase();
  if (/\b(fresher|b\.?tech|bachelor|undergraduate|student|internship)\b/.test(lowerResume) && !/\b([3-9]|1[0-9])\+?\s*years?\b/.test(lowerResume)) {
    return 'fresher';
  }
  return 'mid';
}

/**
 * Strips any existing seniority prefix so we NEVER emit "Senior Junior Python Developer" or "Principal Junior ...".
 */
export function stripSeniorityPrefixes(role: string): string {
  return String(role || 'Software Developer')
    .replace(/\b(executive|principal|staff|lead|senior|sr\.?|junior|jr\.?|entry[\s-]?level|associate|mid[\s-]?level|intern|trainee|graduate)\s+/gi, '')
    .replace(/\s+/g, ' ')
    .trim() || 'Software Developer';
}

/**
 * Builds clean, realistic, level-appropriate job title variants without stacking conflicting prefixes.
 */
export function buildCleanJobTitle(baseRole: string, level: CareerLevel, variant = 0): string {
  const core = stripSeniorityPrefixes(baseRole);
  const byLevel: Record<CareerLevel, string[]> = {
    fresher: [
      `Junior ${core}`,
      `${core} Intern`,
      `Graduate ${core}`,
      `Entry-Level ${core}`,
      `Associate ${core}`,
      `${core} Trainee`,
    ],
    junior: [
      `Junior ${core}`,
      `Associate ${core}`,
      `${core} I`,
      `Early-Career ${core}`,
      `${core} (0–2 Years)`,
      `Junior ${core} — Product Team`,
    ],
    mid: [
      `${core}`,
      `${core} II`,
      `${core} — Platform Team`,
      `Full-Stack ${core}`,
      `Applied ${core}`,
      `${core} Specialist`,
    ],
    senior: [
      `Senior ${core}`,
      `Lead ${core}`,
      `Staff ${core}`,
      `${core} — Core Platform`,
      `Principal ${core}`,
      `Senior ${core} — Systems`,
    ],
  };
  const list = byLevel[level];
  return list[variant % list.length];
}

export function detectJobSeniority(title: string): CareerLevel {
  const lower = (title || '').toLowerCase();
  if (/\b(principal|staff|director|vp|head|lead|senior|sr\.?|architect|executive)\b/.test(lower)) return 'senior';
  if (/\b(intern|trainee|fresher|graduate|entry[\s-]?level|apprentice)\b/.test(lower)) return 'fresher';
  if (/\b(junior|jr\.?|associate|early[\s-]?career|\bi\b)\b/.test(lower)) return 'junior';
  return 'mid';
}

const LEVEL_RANK: Record<CareerLevel, number> = {
  fresher: 0,
  junior: 1,
  mid: 2,
  senior: 3,
};

/**
 * Computes an honest match score from skill overlap and experience-level gap.
 * Ensures a fresher/junior never receives an inflated 87-95% match for Senior/Staff/Principal roles.
 */
export function computeCalibratedMatchScore(
  requiredSkills: string[],
  candidateSkills: string[],
  jobLevel: CareerLevel,
  candidateLevel: CareerLevel
): number {
  const req = (requiredSkills || []).filter(Boolean);
  let overlapRatio = 0.45;
  if (req.length > 0 && candidateSkills.length > 0) {
    const matched = req.filter((rs) => candidateSkills.some((cs) => skillsMatch(cs, rs))).length;
    overlapRatio = matched / req.length;
  }

  let score = Math.round(35 + overlapRatio * 55);
  const gap = LEVEL_RANK[jobLevel] - LEVEL_RANK[candidateLevel];
  if (gap >= 2) {
    score = Math.min(score - 32, 48);
  } else if (gap === 1) {
    score = Math.min(score - 16, 68);
  } else if (gap === -1 && candidateLevel === 'senior') {
    score = Math.min(score, 78);
  }

  return Math.max(18, Math.min(95, score));
}

/**
 * Honest skill-overlap match score for internships.
 * Splits slash-separated alternatives (e.g. "TypeScript / Python / C++") so if any option matches
 * a candidate skill it counts as matched; otherwise unmatched. Never fabricates 87-96% defaults.
 */
export function computeInternshipMatchScore(
  requiredSkills: string[],
  candidateSkills: string[]
): number {
  const req = (requiredSkills || []).map((r) => String(r || '').trim()).filter(Boolean);
  const cand = (candidateSkills || []).map((c) => String(c || '').trim()).filter(Boolean);
  if (req.length === 0 || cand.length === 0) return 35;

  const matched = req.filter((rawReq) => {
    const options = rawReq
      .split(/\s*(?:\/|,|\bor\b)\s*/i)
      .map((s) => s.trim())
      .filter(Boolean);
    return options.some((opt) => cand.some((cs) => skillsMatch(cs, opt)));
  }).length;

  const ratio = matched / req.length;
  // Linear honest mapping: 0/4 -> 20%, 1/4 -> 39%, 2/4 -> 58%, 3/4 -> 76%, 4/4 -> 92%
  return Math.max(20, Math.min(92, Math.round(20 + ratio * 72)));
}

/**
 * Builds a role- and company-specific job search URL (never generic linkedin.com/jobs).
 */
export function buildSpecificJobSearchUrl(platform: string, companyName: string, jobTitle: string): string {
  const query = encodeURIComponent(`${companyName} ${jobTitle}`.trim());
  const roleOnly = encodeURIComponent(jobTitle.trim());
  const p = (platform || '').toLowerCase();
  const c = (companyName || '').toLowerCase();

  if (p.includes('google') || c.includes('google')) {
    return `https://www.google.com/about/careers/applications/jobs/results/?q=${roleOnly}`;
  }
  if (p.includes('microsoft') || c.includes('microsoft')) {
    return `https://careers.microsoft.com/v2/global/en/search?q=${roleOnly}`;
  }
  if (p.includes('amazon') || c.includes('amazon')) {
    return `https://www.amazon.jobs/en/search?base_query=${roleOnly}`;
  }
  if (p.includes('meta') || c.includes('meta')) {
    return `https://www.metacareers.com/jobs?q=${roleOnly}`;
  }
  if (p.includes('naukri')) {
    return `https://www.naukri.com/jobs?k=${roleOnly}`;
  }
  if (p.includes('indeed')) {
    return `https://www.indeed.com/jobs?q=${query}`;
  }
  if (p.includes('internshala')) {
    return `https://internshala.com/internships/keywords-${encodeURIComponent(jobTitle.toLowerCase())}/`;
  }
  return `https://www.linkedin.com/jobs/search/?keywords=${query}`;
}
