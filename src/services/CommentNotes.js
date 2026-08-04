/**
 * Pull technique notes out of source comments.
 * Recognizes METHOD / WHY / PATTERN / NOTE tags and general comment blocks.
 */

const TAG_RE = /^\s*(METHOD|WHY|PATTERN|NOTE|TIP|INVARIANT|COMPLEXITY)\s*:\s*(.+)$/i;

function stripCommentMarkers(line, language) {
  let t = line.trim();
  if (language === 'python') {
    if (t.startsWith('#')) t = t.slice(1).trim();
  } else {
    if (t.startsWith('//')) t = t.slice(2).trim();
    else if (t.startsWith('/*')) t = t.slice(2).trim();
    else if (t.startsWith('*')) t = t.slice(1).trim();
    if (t.endsWith('*/')) t = t.slice(0, -2).trim();
  }
  // Python / JS docstrings fragments
  if ((t.startsWith('"""') || t.startsWith("'''")) && t.length >= 3) {
    t = t.replace(/^["']{3}/, '').replace(/["']{3}$/, '').trim();
  }
  return t;
}

function isCommentLine(line, language) {
  const t = line.trim();
  if (!t) return false;
  if (language === 'python') {
    return t.startsWith('#') || t.startsWith('"""') || t.startsWith("'''");
  }
  return t.startsWith('//') || t.startsWith('/*') || t.startsWith('*') || t.startsWith('*/');
}

/**
 * @returns {{ kind: string, text: string, methodId?: string }[]}
 */
export function extractNotesFromCode(code, language = 'javascript', primaryMethodId) {
  if (!code) return [];
  const lines = code.split('\n');
  const results = [];
  let inBlock = false;
  let inDoc = false;

  for (const raw of lines) {
    const trimmed = raw.trim();

    if (language === 'python') {
      if (trimmed.startsWith('"""') || trimmed.startsWith("'''")) {
        const triple = trimmed.slice(0, 3);
        const rest = trimmed.slice(3);
        if (!inDoc) {
          inDoc = true;
          if (rest.includes(triple)) {
            inDoc = false;
            const inner = rest.replace(triple, '').trim();
            if (inner) pushLine(inner, results, primaryMethodId);
          } else if (rest) {
            pushLine(rest, results, primaryMethodId);
          }
        } else {
          inDoc = false;
          const before = trimmed.replace(triple, '').trim();
          if (before) pushLine(before, results, primaryMethodId);
        }
        continue;
      }
      if (inDoc) {
        pushLine(trimmed, results, primaryMethodId);
        continue;
      }
    } else {
      if (trimmed.includes('/*')) inBlock = true;
      if (inBlock) {
        pushLine(stripCommentMarkers(raw, language), results, primaryMethodId);
        if (trimmed.includes('*/')) inBlock = false;
        continue;
      }
    }

    if (isCommentLine(raw, language)) {
      pushLine(stripCommentMarkers(raw, language), results, primaryMethodId);
    }
  }

  // Deduplicate identical texts
  const seen = new Set();
  return results.filter((r) => {
    const key = `${r.kind}:${r.text}`;
    if (!r.text || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function pushLine(text, results, primaryMethodId) {
  if (!text || text === '/' || text === '*') return;
  // Skip placeholder prompts
  if (/\(name the technique\)|\(why this approach\)|\(one-liner/i.test(text)) return;

  const match = text.match(TAG_RE);
  if (match) {
    const kind = match[1].toLowerCase();
    const body = match[2].trim();
    const entry = { kind, text: body };
    if (kind === 'method') {
      entry.methodId = slugifyMethod(body) || primaryMethodId;
    }
    results.push(entry);
  } else if (text.length > 8) {
    results.push({ kind: 'note', text, methodId: primaryMethodId });
  }
}

function slugifyMethod(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Merge notepad freeform lines that look like structured notes.
 */
export function extractNotesFromNotepad(notepad, primaryMethodId) {
  if (!notepad?.trim()) return [];
  const results = [];
  for (const line of notepad.split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) {
      // markdown headers become notes too
      if (t.startsWith('#') && t.length > 2) {
        results.push({ kind: 'note', text: t.replace(/^#+\s*/, ''), methodId: primaryMethodId });
      }
      continue;
    }
    const match = t.match(TAG_RE);
    if (match) {
      results.push({
        kind: match[1].toLowerCase(),
        text: match[2].trim(),
        methodId: match[1].toLowerCase() === 'method' ? slugifyMethod(match[2]) : primaryMethodId,
      });
    }
  }
  return results;
}
