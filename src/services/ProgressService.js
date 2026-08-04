import { skills, methods, problems, getSkill } from '../data/curriculum';

export function isSkillUnlocked(skill, progress) {
  if (!skill.prerequisites?.length && (progress.xp || 0) >= (skill.xpRequired || 0)) {
    return true;
  }
  const prereqsMet = (skill.prerequisites || []).every((pid) => {
    const skillProblems = problems.filter((p) => p.skillId === pid);
    if (skillProblems.length === 0) return true;
    const solved = skillProblems.filter((p) => progress.completedProblems?.[p.id]).length;
    // Unlock when ≥40% of prereq skill problems solved, or skill has XP
    return solved / skillProblems.length >= 0.4 || (progress.skillXp?.[pid] || 0) >= 40;
  });
  return prereqsMet && (progress.xp || 0) >= (skill.xpRequired || 0);
}

export function skillCompletion(skillId, progress) {
  const list = problems.filter((p) => p.skillId === skillId);
  if (!list.length) return { solved: 0, total: 0, pct: 0 };
  const solved = list.filter((p) => progress.completedProblems?.[p.id]).length;
  return { solved, total: list.length, pct: Math.round((solved / list.length) * 100) };
}

export function methodCompletion(methodId, progress) {
  const list = problems.filter((p) => p.methodIds.includes(methodId));
  if (!list.length) return { solved: 0, total: 0, pct: 0 };
  const solved = list.filter((p) => progress.completedProblems?.[p.id]).length;
  return { solved, total: list.length, pct: Math.round((solved / list.length) * 100) };
}

export function nextRecommendedProblem(progress) {
  // Prefer unlocked skill with lowest completion, easiest unsolved problem
  const unlocked = skills.filter((s) => isSkillUnlocked(s, progress));
  const ranked = unlocked
    .map((s) => ({ skill: s, ...skillCompletion(s.id, progress) }))
    .filter((x) => x.pct < 100)
    .sort((a, b) => a.pct - b.pct || a.skill.tier - b.skill.tier);

  for (const { skill } of ranked) {
    const unsolved = problems
      .filter((p) => p.skillId === skill.id && !progress.completedProblems?.[p.id])
      .sort((a, b) => difficultyRank(a.difficulty) - difficultyRank(b.difficulty));
    if (unsolved[0]) return unsolved[0];
  }
  return problems.find((p) => !progress.completedProblems?.[p.id]) || problems[0];
}

function difficultyRank(d) {
  return { Easy: 0, Medium: 1, Hard: 2 }[d] ?? 1;
}

export function methodBreadcrumb(methodId) {
  const method = methods.find((m) => m.id === methodId);
  if (!method) return null;
  const skill = getSkill(method.skillId);
  return { method, skill };
}

export function relatedMethods(method) {
  if (!method) return [];
  const fromBuilds = (method.buildsInto || [])
    .map((id) => methods.find((m) => m.id === id))
    .filter(Boolean);
  const parents = methods.filter((m) => (m.buildsInto || []).includes(method.id));
  return { upward: parents, downward: fromBuilds };
}
