import { InterviewQuestion } from '../types';

export type DifficultyLevel = 'fresher' | 'junior' | 'mid' | 'senior';

export const DIFFICULTY_OPTIONS: Array<{ value: DifficultyLevel; label: string; subtitle: string }> = [
  { value: 'fresher', label: 'Fresher', subtitle: '0–1 yr · Core fundamentals' },
  { value: 'junior', label: 'Junior', subtitle: '1–2 yrs · Practical skills' },
  { value: 'mid', label: 'Mid', subtitle: '2–5 yrs · Ownership & design' },
  { value: 'senior', label: 'Senior', subtitle: '5+ yrs · Architecture & scale' },
];

export function detectDefaultDifficulty(
  targetRole?: string,
  experienceLevel?: string,
  yearsExperience?: number
): DifficultyLevel {
  const combined = `${targetRole || ''} ${experienceLevel || ''}`.toLowerCase();

  if (/\b(fresher|intern|internship|graduate|trainee|entry[\s-]*level|student|new grad)\b/.test(combined)) {
    return 'fresher';
  }
  if (/\b(junior|jr\.?|associate)\b/.test(combined)) {
    return 'junior';
  }
  if (/\b(senior|sr\.?|staff|principal|lead|architect|director|vp|head of|manager)\b/.test(combined)) {
    return 'senior';
  }
  if (typeof yearsExperience === 'number') {
    if (yearsExperience < 1) return 'fresher';
    if (yearsExperience < 2.5) return 'junior';
    if (yearsExperience < 5.5) return 'mid';
    return 'senior';
  }
  return 'mid';
}

const SENIOR_BUZZWORD_REGEX =
  /\b(cache stampede|thundering herd|distributed lock|kubernetes|k8s|multi-region|faang|staff architect|executive|microservices mesh|sharding)\b/i;

export function getLevelQuestionBank(level: DifficultyLevel, targetRole: string): InterviewQuestion[] {
  const roleLabel = targetRole?.trim() || 'Software Developer';

  if (level === 'fresher') {
    return [
      {
        question: `Can you walk us through a college or personal project that best reflects your skills for ${roleLabel}?`,
        category: 'Behavioral',
        whyAsked: 'Checks hands-on understanding of code you personally wrote and how clearly you explain fundamentals.',
        winningAnswerStrategy:
          'Explain the goal, the exact tools you used, one bug you solved, and what you would improve next. Only mention results you can verify.',
      },
      {
        question: 'Explain the difference between a list, tuple, set, and dictionary in Python (or equivalent data structures in your language).',
        category: 'Technical',
        whyAsked: 'Tests core programming fundamentals expected at the fresher level.',
        winningAnswerStrategy:
          'Contrast mutability, ordering, uniqueness, and typical lookup use cases with one short real example for each.',
      },
      {
        question: 'What is the difference between INNER JOIN and LEFT JOIN in SQL, and what is a primary key vs. a foreign key?',
        category: 'Technical',
        whyAsked: 'Verifies basic relational database fluency required for most entry-level roles.',
        winningAnswerStrategy:
          'Give a simple two-table example (e.g. users and orders) showing which rows are kept by INNER JOIN vs. LEFT JOIN, and explain how keys enforce relationships.',
      },
      {
        question: 'How do HTML, CSS, and JavaScript work together, and how do you make a webpage responsive on mobile screens?',
        category: 'Technical',
        whyAsked: 'Checks foundational web knowledge without expecting advanced frontend architecture.',
        winningAnswerStrategy:
          'Describe semantic HTML structure, CSS Flexbox/Grid and media queries for responsive layout, and JavaScript for interactivity.',
      },
      {
        question: 'Explain how Git branches, commits, and pull requests help a team collaborate safely.',
        category: 'Technical',
        whyAsked: 'Confirms you can collaborate on shared repositories without breaking main code.',
        winningAnswerStrategy:
          'Walk through creating a feature branch, making small commits, opening a pull request for review, and resolving a basic merge conflict.',
      },
      {
        question: 'Tell me about a time you got stuck on an error or tough assignment. How did you debug and solve it?',
        category: 'Behavioral',
        whyAsked: 'Assesses persistence, reading error messages, and willingness to learn quickly.',
        winningAnswerStrategy:
          'Use STAR: state the bug, how you checked logs/documentation, isolated the cause, fixed it, and tested the result.',
      },
    ];
  }

  if (level === 'junior') {
    return [
      {
        question: `In a ${roleLabel} role, how do you debug an API endpoint that suddenly returns wrong data or a 500 error?`,
        category: 'Technical',
        whyAsked: 'Checks practical debugging workflow across frontend, API, and database layers.',
        winningAnswerStrategy:
          'Trace step by step: reproduce the request, check server logs/stack trace, inspect input validation and SQL queries, write a targeted fix, and verify with tests.',
      },
      {
        question: 'How do React props and state differ, and how do you handle API loading and error states cleanly in a component?',
        category: 'Technical',
        whyAsked: 'Evaluates practical frontend state management without over-engineering.',
        winningAnswerStrategy:
          'Explain props as read-only inputs and state as mutable component data, and show how to track loading, data, and error flags with clear user feedback.',
      },
      {
        question: 'What are SQL indexes, and when can adding an index help or hurt performance?',
        category: 'Technical',
        whyAsked: 'Tests practical database awareness beyond basic SELECT queries.',
        winningAnswerStrategy:
          'Explain that indexes speed up frequent WHERE/JOIN lookups at the cost of extra storage and slightly slower INSERT/UPDATE writes.',
      },
      {
        question: 'How do you write clean, maintainable code in Python (or your main language) and handle exceptions properly?',
        category: 'Technical',
        whyAsked: 'Looks for readable function design, modularity, and safe error handling.',
        winningAnswerStrategy:
          'Mention small single-purpose functions, clear naming, catching specific exceptions instead of bare except blocks, and meaningful error messages.',
      },
      {
        question: 'How do you use Git when reviewing a teammate’s pull request or resolving merge conflicts?',
        category: 'Behavioral',
        whyAsked: 'Measures day-to-day collaboration readiness in an engineering team.',
        winningAnswerStrategy:
          'Focus on constructive review comments, pulling latest main early, understanding both sides of a conflict before editing, and re-running tests.',
      },
      {
        question: 'Describe a feature or bug fix you completed recently. How did you verify it worked before sharing it?',
        category: 'Behavioral',
        whyAsked: 'Evaluates attention to testing, edge cases, and ownership at the junior level.',
        winningAnswerStrategy:
          'State the requirement, list the edge cases you checked (empty inputs, invalid values, mobile layout), and explain the unit or manual tests you ran.',
      },
    ];
  }

  if (level === 'mid') {
    return [
      {
        question: `How do you design a REST API for a core ${roleLabel} workflow to keep it clean, predictable, and easy to evolve?`,
        category: 'Technical',
        whyAsked: 'Assesses end-to-end API design, validation, error semantics, and backwards compatibility.',
        winningAnswerStrategy:
          'Cover resource naming, HTTP status codes, pagination/filtering, schema validation, auth checks, and non-breaking additive updates.',
      },
      {
        question: 'Tell me about a time you improved performance in an existing feature without breaking behavior.',
        category: 'Behavioral',
        whyAsked: 'Checks measurement-first engineering habits rather than premature optimization.',
        winningAnswerStrategy:
          'Use STAR: explain how you measured the bottleneck first, the targeted change (e.g., query optimization or reducing re-renders), and how you confirmed correctness.',
      },
      {
        question: 'How do you balance writing automated tests and delivering sprint features on a tight deadline?',
        category: 'Behavioral',
        whyAsked: 'Evaluates pragmatic judgment and ownership of code quality.',
        winningAnswerStrategy:
          'Describe prioritizing tests on critical business logic and regression-prone paths first, then adding broader integration coverage iteratively.',
      },
      {
        question: 'How do you handle authentication, authorization, and basic OWASP security risks in a web application?',
        category: 'Skill Gap',
        whyAsked: 'Confirms solid production security fundamentals expected from mid-level engineers.',
        winningAnswerStrategy:
          'Discuss parameterized queries against SQL injection, strict input validation, safe output escaping against XSS, and server-side role/ownership checks.',
      },
      {
        question: 'Walk through how you investigate a production bug affecting a subset of users.',
        category: 'Technical',
        whyAsked: 'Assesses structured triage, logging, and communication during incidents.',
        winningAnswerStrategy:
          'Outline scoping the impact, checking structured logs and recent deploys, isolating root cause, deploying a safe fix, and adding monitoring to catch repeats.',
      },
    ];
  }

  return [
    {
      question: `How would you architect a scalable, resilient system for ${roleLabel} workloads while balancing cost and complexity?`,
      category: 'Technical',
      whyAsked: 'Evaluates senior architectural judgment, trade-off analysis, and operational maturity.',
      winningAnswerStrategy:
        'Clarify non-functional requirements first, outline bottlenecks, compare simple vs. distributed designs, and explain observability and failure recovery plans.',
    },
    {
      question: 'Tell me about a high-stakes technical trade-off where you aligned product, design, and engineering stakeholders.',
      category: 'Behavioral',
      whyAsked: 'Tests technical leadership, clear communication, and pragmatic decision-making.',
      winningAnswerStrategy:
        'Use STAR: frame the constraints, present options with explicit risks/timelines, describe how you built alignment, and share the verified outcome.',
    },
    {
      question: 'How do you prevent cache stampedes and ensure consistency between a caching layer and your primary database?',
      category: 'Skill Gap',
      whyAsked: 'Probes distributed systems depth and production edge-case awareness.',
      winningAnswerStrategy:
        'Explain cache-aside with TTL jitter, single-flight/request coalescing, explicit invalidation rules, and fallback behavior during cache outages.',
    },
    {
      question: 'Describe how you mentor junior engineers and raise code quality standards across a team.',
      category: 'Behavioral',
      whyAsked: 'Assesses force-multiplier impact beyond individual code output.',
      winningAnswerStrategy:
        'Discuss actionable design/code reviews, clear documentation, pairing on complex bugs, and building lightweight team guardrails.',
    },
    {
      question: 'Walk through a major production incident you led. What systemic changes prevented recurrence?',
      category: 'Technical',
      whyAsked: 'Checks blameless post-mortem culture and long-term reliability thinking.',
      winningAnswerStrategy:
        'Detail triage, mitigation, root cause, stakeholder communication, and concrete structural safeguards added afterward.',
    },
  ];
}

export function resolveQuestionsForDifficulty(
  selectedLevel: DifficultyLevel,
  detectedLevel: DifficultyLevel,
  targetRole: string,
  aiQuestions?: InterviewQuestion[]
): InterviewQuestion[] {
  const bank = getLevelQuestionBank(selectedLevel, targetRole);

  if (selectedLevel !== detectedLevel || !aiQuestions || aiQuestions.length === 0) {
    return bank;
  }

  // Filter out overly senior distributed-system questions when the candidate is fresher or junior.
  const filteredAi =
    selectedLevel === 'fresher' || selectedLevel === 'junior'
      ? aiQuestions.filter(
          (q) => !SENIOR_BUZZWORD_REGEX.test(`${q.question} ${q.whyAsked} ${q.winningAnswerStrategy}`)
        )
      : aiQuestions;

  return filteredAi.length >= 3 ? filteredAi : bank;
}
