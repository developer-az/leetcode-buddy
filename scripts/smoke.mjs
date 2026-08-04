/**
 * Quick sanity checks for comment harvest + JS runner (no test framework required).
 */
import { extractNotesFromCode } from '../src/services/CommentNotes.js';
import { runJavaScriptTests } from '../src/services/CodeRunner.js';
import { getProblem } from '../src/data/curriculum.js';

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failed++;
  } else {
    console.log('ok:', msg);
  }
}

const code = `
/**
 * METHOD: hash-lookup
 * WHY: store complements for O(1) checks
 * PATTERN: map value -> index, query target - x
 */
function twoSum(nums, target) {
  // NOTE: insert after check to avoid using same index
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
`;

const notes = extractNotesFromCode(code, 'javascript', 'hash-lookup');
assert(notes.some((n) => n.kind === 'method' && /hash/i.test(n.text)), 'extracts METHOD');
assert(notes.some((n) => n.kind === 'why'), 'extracts WHY');
assert(notes.some((n) => n.kind === 'pattern'), 'extracts PATTERN');
assert(notes.some((n) => n.kind === 'note'), 'extracts NOTE');

const problem = getProblem('two-sum');
const result = runJavaScriptTests(code, problem);
assert(result.passed === result.total && result.total === 3, `two-sum passes all tests (${result.passed}/${result.total})`);

const stairs = getProblem('climbing-stairs');
const stairsCode = `
function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) {
    const next = a + b;
    a = b; b = next;
  }
  return b;
}
`;
const r2 = runJavaScriptTests(stairsCode, stairs);
assert(r2.passed === r2.total, `climbing-stairs passes (${r2.passed}/${r2.total})`);

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nAll checks passed');
