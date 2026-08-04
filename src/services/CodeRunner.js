/**
 * In-browser JavaScript test runner for interview-style practice.
 * Python / Java / C++ drafts are saved & noted but not executed here.
 */

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b) return false;
  if (a == null || b == null) return a === b;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }
  if (typeof a === 'object') {
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every((k) => deepEqual(a[k], b[k]));
  }
  return false;
}

function normalizeUnordered(actual, expected) {
  if (!Array.isArray(actual) || !Array.isArray(expected)) return { actual, expected };
  const sortDeep = (arr) =>
    [...arr].map((x) => (Array.isArray(x) ? [...x].sort().join('\0') : x)).sort();
  return { actual: sortDeep(actual), expected: sortDeep(expected) };
}

function normalizeGroups(actual, expected) {
  const key = (group) => [...group].sort().join('\0');
  const a = [...actual].map(key).sort();
  const e = [...expected].map(key).sort();
  return { actual: a, expected: e };
}

/**
 * Execute user JS against curated tests.
 * @returns {{ passed: number, total: number, results: object[], error?: string }}
 */
export function runJavaScriptTests(code, problem) {
  const { fnName, tests } = problem;
  if (!fnName || !tests?.length) {
    return { passed: 0, total: 0, results: [], error: 'No runnable tests for this problem.' };
  }

  let fn;
    try {
      // Dynamic compile of user solution for interview-style local runs
      const factory = new Function(`${code}\n; return typeof ${fnName} === 'function' ? ${fnName} : null;`);
      fn = factory();
    if (typeof fn !== 'function') {
      return {
        passed: 0,
        total: tests.length,
        results: [],
        error: `Function \`${fnName}\` not found. Export it as a top-level function.`,
      };
    }
  } catch (e) {
    return {
      passed: 0,
      total: tests.length,
      results: [],
      error: `Compile error: ${e.message}`,
    };
  }

  const results = [];
  let passed = 0;

  for (let i = 0; i < tests.length; i++) {
    const t = tests[i];
    try {
      const args = structuredClone(t.args);
      const raw = fn(...args);
      let ok;
      if (t.unorderedGroups) {
        const n = normalizeGroups(raw, t.expected);
        ok = deepEqual(n.actual, n.expected);
      } else if (t.unordered) {
        const n = normalizeUnordered(raw, t.expected);
        ok = deepEqual(n.actual, n.expected);
      } else if (typeof t.expected === 'number' && typeof raw === 'number') {
        ok = Math.abs(raw - t.expected) < 1e-6;
      } else {
        ok = deepEqual(raw, t.expected);
      }
      if (ok) passed++;
      results.push({
        index: i,
        passed: ok,
        args: t.args,
        expected: t.expected,
        actual: raw,
      });
    } catch (e) {
      results.push({
        index: i,
        passed: false,
        args: t.args,
        expected: t.expected,
        actual: null,
        error: e.message,
      });
    }
  }

  return { passed, total: tests.length, results };
}

export function canRunInBrowser(language) {
  return language === 'javascript';
}
