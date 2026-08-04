/**
 * Progressive coding curriculum — skills stack like gym form.
 * Each skill unlocks after prerequisites; methods nest under skills;
 * problems drill a specific method.
 */

export const LANGUAGES = [
  { id: 'javascript', label: 'JavaScript', ext: 'js', comment: '//' },
  { id: 'python', label: 'Python', ext: 'py', comment: '#' },
  { id: 'java', label: 'Java', ext: 'java', comment: '//' },
  { id: 'cpp', label: 'C++', ext: 'cpp', comment: '//' },
];

export const skills = [
  {
    id: 'arrays',
    name: 'Arrays & Strings',
    emoji: null,
    tier: 1,
    xpRequired: 0,
    prerequisites: [],
    color: '#c8f542',
    summary: 'Index, slice, and walk linear data. Everything else builds on this footing.',
    formCue: 'Stand tall — know your indices before you move.',
  },
  {
    id: 'hashmaps',
    name: 'Hash Maps',
    tier: 1,
    xpRequired: 0,
    prerequisites: [],
    color: '#5eead4',
    summary: 'Trade space for O(1) lookups. The workhorse of interview speed.',
    formCue: 'If you scan twice, ask whether a map could make it once.',
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    tier: 2,
    xpRequired: 80,
    prerequisites: ['arrays'],
    color: '#fbbf24',
    summary: 'Two indices move with intent — opposite ends, same direction, or fast/slow.',
    formCue: 'One pointer is a guess; two pointers are a conversation.',
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    tier: 2,
    xpRequired: 120,
    prerequisites: ['two-pointers'],
    color: '#fb923c',
    summary: 'Maintain a contiguous range as you expand and shrink. Subarray problems live here.',
    formCue: 'Grow until invalid, shrink until valid — rhythm over brute force.',
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    tier: 2,
    xpRequired: 100,
    prerequisites: ['arrays'],
    color: '#a78bfa',
    summary: 'Halve the search space. Works on sorted arrays and monotonic answer spaces.',
    formCue: 'Ask: can I throw away half?',
  },
  {
    id: 'stacks',
    name: 'Stacks & Queues',
    tier: 2,
    xpRequired: 100,
    prerequisites: ['arrays'],
    color: '#38bdf8',
    summary: 'LIFO and FIFO for nesting, next-greater, and BFS order.',
    formCue: 'Last in resolves first when nesting matters.',
  },
  {
    id: 'linked-lists',
    name: 'Linked Lists',
    tier: 2,
    xpRequired: 80,
    prerequisites: ['two-pointers'],
    color: '#f472b6',
    summary: 'Pointer surgery — reverse, merge, detect cycles without random access.',
    formCue: 'Draw the nodes. Never lose the rest of the list.',
  },
  {
    id: 'trees',
    name: 'Trees',
    tier: 3,
    xpRequired: 200,
    prerequisites: ['stacks', 'two-pointers'],
    color: '#34d399',
    summary: 'DFS, BFS, and recursive structure. Binary trees are interview bread and butter.',
    formCue: 'Define the recursive case before you code it.',
  },
  {
    id: 'graphs',
    name: 'Graphs',
    tier: 3,
    xpRequired: 280,
    prerequisites: ['trees', 'hashmaps'],
    color: '#60a5fa',
    summary: 'Nodes and edges — BFS/DFS, topological order, shortest paths.',
    formCue: 'Visited set first. Then choose BFS vs DFS.',
  },
  {
    id: 'heaps',
    name: 'Heaps & Priority',
    tier: 3,
    xpRequired: 240,
    prerequisites: ['hashmaps', 'arrays'],
    color: '#f87171',
    summary: 'Always grab the extreme in O(log n). Top-K and merge patterns.',
    formCue: 'What do I need next — min or max?',
  },
  {
    id: 'dp',
    name: 'Dynamic Programming',
    tier: 4,
    xpRequired: 400,
    prerequisites: ['binary-search', 'trees'],
    color: '#e879f9',
    summary: 'Optimal substructure + overlapping subproblems. Bottom-up or memoized top-down.',
    formCue: 'State → transition → base case. Write those three before code.',
  },
];

export const methods = [
  // Arrays
  {
    id: 'linear-scan',
    skillId: 'arrays',
    name: 'Linear Scan',
    level: 'foundation',
    summary: 'Walk the array once. Track a running value (min, max, sum, flag).',
    intuition: 'When the answer depends on seeing every element exactly once with O(1) extra work.',
    checklist: ['Know start/end bounds', 'Decide what state you carry', 'Handle empty input'],
    buildsInto: ['frequency-count', 'opposite-ends'],
  },
  {
    id: 'frequency-count',
    skillId: 'arrays',
    name: 'Frequency Counting',
    level: 'foundation',
    summary: 'Count occurrences with an array (fixed alphabet) or hash map.',
    intuition: 'Anagrams, majority elements, and "has duplicate" problems.',
    checklist: ['Choose array vs map', 'Single pass usually enough', 'Watch off-by-one on char codes'],
    buildsInto: ['hash-lookup', 'grouping'],
  },
  {
    id: 'in-place-mutate',
    skillId: 'arrays',
    name: 'In-Place Mutation',
    level: 'foundation',
    summary: 'Rewrite the array with a write pointer while reading with another.',
    intuition: 'Remove duplicates / move zeros without allocating a new array.',
    checklist: ['Separate read vs write index', 'Preserve relative order if required', 'Return new length if asked'],
    buildsInto: ['same-direction'],
  },
  // Hash maps
  {
    id: 'hash-lookup',
    skillId: 'hashmaps',
    name: 'Complement Lookup',
    level: 'foundation',
    summary: 'Store what you have seen; query for what you need (target − x).',
    intuition: 'Two Sum and every "pair that sums / matches" variant.',
    checklist: ['What is the key?', 'What is the value?', 'Insert after check to avoid self-match'],
    buildsInto: ['grouping', 'prefix-map'],
  },
  {
    id: 'grouping',
    skillId: 'hashmaps',
    name: 'Grouping by Key',
    level: 'foundation',
    summary: 'Bucket items by a derived key (sorted string, signature, category).',
    intuition: 'Group anagrams, isomorphic patterns, cluster by property.',
    checklist: ['Define a stable key function', 'Map → list of items', 'Convert to result format'],
    buildsInto: ['prefix-map'],
  },
  {
    id: 'prefix-map',
    skillId: 'hashmaps',
    name: 'Prefix / Running State Map',
    level: 'intermediate',
    summary: 'Store prefix sums or running signatures to answer subarray queries in O(1).',
    intuition: 'Subarray sum equals K, contiguous binary, path sum variants.',
    checklist: ['Define prefix meaning', 'Seed map with base case (0 → 1)', 'Update map after query'],
    buildsInto: ['variable-window'],
  },
  // Two pointers
  {
    id: 'opposite-ends',
    skillId: 'two-pointers',
    name: 'Opposite Ends',
    level: 'foundation',
    summary: 'Left at start, right at end. Move the side that improves the invariant.',
    intuition: 'Sorted Two Sum, container with most water, palindrome check.',
    checklist: ['Sorted or symmetric structure?', 'What moves left vs right?', 'Stop when pointers meet'],
    buildsInto: ['same-direction', 'fast-slow'],
  },
  {
    id: 'same-direction',
    skillId: 'two-pointers',
    name: 'Same Direction',
    level: 'foundation',
    summary: 'Both pointers move forward; slow trails fast for partitions or unique writes.',
    intuition: 'Remove duplicates, partition arrays, Dutch national flag (3 pointers).',
    checklist: ['Name slow and fast roles', 'Invariant: [0..slow) is "done"', 'Advance carefully'],
    buildsInto: ['fixed-window', 'variable-window'],
  },
  {
    id: 'fast-slow',
    skillId: 'two-pointers',
    name: 'Fast & Slow (Floyd)',
    level: 'intermediate',
    summary: 'Different speeds detect cycles or find midpoints without knowing length.',
    intuition: 'Linked list cycle, middle of list, happy number.',
    checklist: ['Fast moves 2×', 'Null checks before fast.next', 'Meeting point → cycle math'],
    buildsInto: ['list-reverse'],
  },
  // Sliding window
  {
    id: 'fixed-window',
    skillId: 'sliding-window',
    name: 'Fixed Window',
    level: 'foundation',
    summary: 'Window size K stays constant — add right, drop left.',
    intuition: 'Max sum of K elements, averages, anagrams of length K.',
    checklist: ['Build first window', 'Slide: +right −left', 'Track best answer'],
    buildsInto: ['variable-window'],
  },
  {
    id: 'variable-window',
    skillId: 'sliding-window',
    name: 'Variable Window',
    level: 'intermediate',
    summary: 'Expand right while valid; shrink left when constraint breaks.',
    intuition: 'Longest substring without repeat, min window covering chars.',
    checklist: ['Define validity', 'Expand then shrink loop', 'Update answer at valid moments'],
    buildsInto: ['prefix-map'],
  },
  // Binary search
  {
    id: 'classic-bisect',
    skillId: 'binary-search',
    name: 'Classic Bisect',
    level: 'foundation',
    summary: 'Lo/hi on a sorted array. Mid decides which half dies.',
    intuition: 'Find target, lower/upper bound, insertion index.',
    checklist: ['Inclusive vs exclusive bounds', 'Avoid overflow mid', 'Post-loop verify'],
    buildsInto: ['answer-space'],
  },
  {
    id: 'answer-space',
    skillId: 'binary-search',
    name: 'Search on Answer Space',
    level: 'advanced',
    summary: 'Binary search the answer itself when feasibility is monotonic.',
    intuition: 'Min capacity to ship, koko eating bananas, split array largest sum.',
    checklist: ['Define predicate feasible(x)', 'Prove monotonicity', 'Binary search x range'],
    buildsInto: [],
  },
  // Stacks
  {
    id: 'next-greater',
    skillId: 'stacks',
    name: 'Monotonic Stack',
    level: 'intermediate',
    summary: 'Maintain increasing/decreasing stack to answer next-greater/smaller in O(n).',
    intuition: 'Daily temperatures, largest rectangle, next greater element.',
    checklist: ['What order is monotonic?', 'Pop while violated', 'Store index not just value'],
    buildsInto: [],
  },
  {
    id: 'paren-nesting',
    skillId: 'stacks',
    name: 'Nesting / Matching',
    level: 'foundation',
    summary: 'Push openers; pop on closers. Stack depth = nesting depth.',
    intuition: 'Valid parentheses, decode string, calculator.',
    checklist: ['Map closers to openers', 'Empty stack checks', 'Leftover openers = invalid'],
    buildsInto: ['next-greater'],
  },
  // Linked lists
  {
    id: 'list-reverse',
    skillId: 'linked-lists',
    name: 'Reverse Pointers',
    level: 'foundation',
    summary: 'prev / curr / next dance to reverse a segment in-place.',
    intuition: 'Reverse list, reverse K-group, palindrome list.',
    checklist: ['Save next before overwrite', 'Advance all three', 'Return new head'],
    buildsInto: ['list-merge'],
  },
  {
    id: 'list-merge',
    skillId: 'linked-lists',
    name: 'Merge & Dummy Head',
    level: 'foundation',
    summary: 'Dummy node simplifies edge cases when building a new list.',
    intuition: 'Merge two sorted lists, add two numbers, partition list.',
    checklist: ['Dummy before real head', 'Tail pointer grows result', 'Return dummy.next'],
    buildsInto: [],
  },
  // Trees
  {
    id: 'tree-dfs',
    skillId: 'trees',
    name: 'Tree DFS / Recursion',
    level: 'foundation',
    summary: 'Pre/in/post order. Solve left & right, combine at parent.',
    intuition: 'Max depth, path sum, validate BST, serialize.',
    checklist: ['Base: null node', 'What to compute bottom-up?', 'Pass state down if needed'],
    buildsInto: ['tree-bfs'],
  },
  {
    id: 'tree-bfs',
    skillId: 'trees',
    name: 'Level-Order BFS',
    level: 'foundation',
    summary: 'Queue processes the tree level by level.',
    intuition: 'Level averages, zigzag, right side view.',
    checklist: ['Capture level size before loop', 'Enqueue children', 'Result per level'],
    buildsInto: ['graph-bfs'],
  },
  // Graphs
  {
    id: 'graph-bfs',
    skillId: 'graphs',
    name: 'Graph BFS',
    level: 'intermediate',
    summary: 'Shortest path in unweighted graphs; multi-source floods.',
    intuition: 'Word ladder, walls and gates, rotting oranges.',
    checklist: ['Visited before enqueue', 'Distance / parent tracking', 'Queue seed(s)'],
    buildsInto: ['graph-dfs'],
  },
  {
    id: 'graph-dfs',
    skillId: 'graphs',
    name: 'Graph DFS / Components',
    level: 'intermediate',
    summary: 'Explore deeply to mark components, detect cycles, topo-sort prep.',
    intuition: 'Number of islands, clone graph, course schedule.',
    checklist: ['Adjacency list', 'Visited / color states', 'Backtrack if path-based'],
    buildsInto: [],
  },
  // Heaps
  {
    id: 'top-k',
    skillId: 'heaps',
    name: 'Top-K with Heap',
    level: 'intermediate',
    summary: 'Size-K heap keeps the extreme K elements in O(n log k).',
    intuition: 'Kth largest, top K frequent, merge K lists.',
    checklist: ['Min-heap vs max-heap choice', 'Cap heap at K', 'Extract in order if needed'],
    buildsInto: [],
  },
  // DP
  {
    id: '1d-dp',
    skillId: 'dp',
    name: '1D DP',
    level: 'advanced',
    summary: 'dp[i] depends on a few prior indices. Climbing stairs lineage.',
    intuition: 'House robber, coin change, LIS (with patience or DP).',
    checklist: ['Define dp[i] meaning', 'Transition formula', 'Base cases + iteration order'],
    buildsInto: ['2d-dp'],
  },
  {
    id: '2d-dp',
    skillId: 'dp',
    name: '2D DP',
    level: 'advanced',
    summary: 'Grid or two-string state. Fill table by dependency order.',
    intuition: 'Unique paths, edit distance, LCS, knapsack.',
    checklist: ['Rows/cols meaning', 'Border initialization', 'Space-optimize if possible'],
    buildsInto: [],
  },
];

const jsStarter = (sig, body = '  // Your code here\n') =>
  `/**\n * METHOD: (name the technique)\n * WHY: (why this approach)\n * PATTERN: (one-liner pattern note)\n */\n${sig} {\n${body}}\n`;

const pyStarter = (sig, body = '    # Your code here\n    pass\n') =>
  `"""\nMETHOD: (name the technique)\nWHY: (why this approach)\nPATTERN: (one-liner pattern note)\n"""\n${sig}:\n${body}`;

export const problems = [
  {
    id: 'two-sum',
    number: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    skillId: 'hashmaps',
    methodIds: ['hash-lookup', 'linear-scan'],
    primaryMethodId: 'hash-lookup',
    xp: 40,
    timeLimitMin: 20,
    prompt: `Given an array of integers \`nums\` and an integer \`target\`, return the **indices** of the two numbers that add up to \`target\`.

You may assume each input has exactly one solution, and you may not use the same element twice.

Return the answer in any order.`,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] == 9' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
    ],
    constraints: ['2 ≤ nums.length ≤ 10⁴', '-10⁹ ≤ nums[i], target ≤ 10⁹', 'Only one valid answer'],
    starters: {
      javascript: jsStarter(
        'function twoSum(nums, target)',
        `  // METHOD: hash-lookup\n  // WHY: store complements so each element is checked in O(1)\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n`
      ),
      python: pyStarter(
        'def two_sum(nums, target)',
        `    # METHOD: hash-lookup\n    # WHY: store complements so each element is checked in O(1)\n    seen = {}\n    for i, n in enumerate(nums):\n        need = target - n\n        if need in seen:\n            return [seen[need], i]\n        seen[n] = i\n    return []\n`
      ),
      java: `/**\n * METHOD: hash-lookup\n * WHY: O(1) complement checks\n */\nclass Solution {\n  public int[] twoSum(int[] nums, int target) {\n    // Your code here\n    return new int[]{};\n  }\n}\n`,
      cpp: `/**\n * METHOD: hash-lookup\n * WHY: O(1) complement checks\n */\nvector<int> twoSum(vector<int>& nums, int target) {\n  // Your code here\n  return {};\n}\n`,
    },
    // Runnable JS harness
    fnName: 'twoSum',
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    id: 'contains-duplicate',
    number: 217,
    title: 'Contains Duplicate',
    difficulty: 'Easy',
    skillId: 'hashmaps',
    methodIds: ['hash-lookup', 'frequency-count'],
    primaryMethodId: 'hash-lookup',
    xp: 30,
    timeLimitMin: 15,
    prompt: `Given an integer array \`nums\`, return \`true\` if any value appears **at least twice**, and \`false\` if every element is distinct.`,
    examples: [
      { input: 'nums = [1,2,3,1]', output: 'true' },
      { input: 'nums = [1,2,3,4]', output: 'false' },
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁵'],
    starters: {
      javascript: jsStarter(
        'function containsDuplicate(nums)',
        `  // METHOD: hash-lookup\n  const seen = new Set();\n  for (const n of nums) {\n    if (seen.has(n)) return true;\n    seen.add(n);\n  }\n  return false;\n`
      ),
      python: pyStarter('def contains_duplicate(nums)', '    # METHOD: hash-lookup\n    return len(nums) != len(set(nums))\n'),
      java: `class Solution {\n  public boolean containsDuplicate(int[] nums) {\n    // Your code here\n    return false;\n  }\n}\n`,
      cpp: `bool containsDuplicate(vector<int>& nums) {\n  // Your code here\n  return false;\n}\n`,
    },
    fnName: 'containsDuplicate',
    tests: [
      { args: [[1, 2, 3, 1]], expected: true },
      { args: [[1, 2, 3, 4]], expected: false },
      { args: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], expected: true },
    ],
  },
  {
    id: 'max-profit',
    number: 121,
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    skillId: 'arrays',
    methodIds: ['linear-scan'],
    primaryMethodId: 'linear-scan',
    xp: 35,
    timeLimitMin: 20,
    prompt: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`th day.

You want to maximize profit by choosing a single day to buy and a different day in the future to sell.

Return the maximum profit. If no profit is possible, return \`0\`.`,
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy at 1, sell at 6' },
      { input: 'prices = [7,6,4,3,1]', output: '0' },
    ],
    constraints: ['1 ≤ prices.length ≤ 10⁵'],
    starters: {
      javascript: jsStarter(
        'function maxProfit(prices)',
        `  // METHOD: linear-scan\n  // WHY: track the lowest price so far; profit is price - minSoFar\n  let minPrice = Infinity;\n  let best = 0;\n  for (const p of prices) {\n    minPrice = Math.min(minPrice, p);\n    best = Math.max(best, p - minPrice);\n  }\n  return best;\n`
      ),
      python: pyStarter(
        'def max_profit(prices)',
        `    # METHOD: linear-scan\n    min_price = float('inf')\n    best = 0\n    for p in prices:\n        min_price = min(min_price, p)\n        best = max(best, p - min_price)\n    return best\n`
      ),
      java: `class Solution {\n  public int maxProfit(int[] prices) {\n    // Your code here\n    return 0;\n  }\n}\n`,
      cpp: `int maxProfit(vector<int>& prices) {\n  // Your code here\n  return 0;\n}\n`,
    },
    fnName: 'maxProfit',
    tests: [
      { args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { args: [[7, 6, 4, 3, 1]], expected: 0 },
      { args: [[2, 4, 1]], expected: 2 },
    ],
  },
  {
    id: 'valid-anagram',
    number: 242,
    title: 'Valid Anagram',
    difficulty: 'Easy',
    skillId: 'arrays',
    methodIds: ['frequency-count'],
    primaryMethodId: 'frequency-count',
    xp: 30,
    timeLimitMin: 15,
    prompt: `Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.`,
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' },
    ],
    constraints: ['s and t consist of lowercase English letters'],
    starters: {
      javascript: jsStarter(
        'function isAnagram(s, t)',
        `  // METHOD: frequency-count\n  if (s.length !== t.length) return false;\n  const count = new Array(26).fill(0);\n  for (let i = 0; i < s.length; i++) {\n    count[s.charCodeAt(i) - 97]++;\n    count[t.charCodeAt(i) - 97]--;\n  }\n  return count.every(c => c === 0);\n`
      ),
      python: pyStarter(
        'def is_anagram(s, t)',
        `    # METHOD: frequency-count\n    if len(s) != len(t):\n        return False\n    from collections import Counter\n    return Counter(s) == Counter(t)\n`
      ),
      java: `class Solution {\n  public boolean isAnagram(String s, String t) {\n    // Your code here\n    return false;\n  }\n}\n`,
      cpp: `bool isAnagram(string s, string t) {\n  // Your code here\n  return false;\n}\n`,
    },
    fnName: 'isAnagram',
    tests: [
      { args: ['anagram', 'nagaram'], expected: true },
      { args: ['rat', 'car'], expected: false },
      { args: ['a', 'ab'], expected: false },
    ],
  },
  {
    id: 'two-sum-ii',
    number: 167,
    title: 'Two Sum II (Sorted)',
    difficulty: 'Medium',
    skillId: 'two-pointers',
    methodIds: ['opposite-ends'],
    primaryMethodId: 'opposite-ends',
    xp: 45,
    timeLimitMin: 20,
    prompt: `Given a **1-indexed** sorted array of integers \`numbers\` and a \`target\`, find two numbers that sum to target.

Return their indices as \`[index1, index2]\` (1-indexed). You must use only constant extra space.`,
    examples: [
      { input: 'numbers = [2,7,11,15], target = 9', output: '[1,2]' },
      { input: 'numbers = [2,3,4], target = 6', output: '[1,3]' },
    ],
    constraints: ['Array is sorted ascending', 'Exactly one solution', 'O(1) extra space'],
    starters: {
      javascript: jsStarter(
        'function twoSum(numbers, target)',
        `  // METHOD: opposite-ends\n  // WHY: sorted → if sum too big, shrink right; too small, grow left\n  let L = 0, R = numbers.length - 1;\n  while (L < R) {\n    const sum = numbers[L] + numbers[R];\n    if (sum === target) return [L + 1, R + 1];\n    if (sum < target) L++;\n    else R--;\n  }\n  return [];\n`
      ),
      python: pyStarter(
        'def two_sum(numbers, target)',
        `    # METHOD: opposite-ends\n    L, R = 0, len(numbers) - 1\n    while L < R:\n        s = numbers[L] + numbers[R]\n        if s == target:\n            return [L + 1, R + 1]\n        if s < target:\n            L += 1\n        else:\n            R -= 1\n    return []\n`
      ),
      java: `class Solution {\n  public int[] twoSum(int[] numbers, int target) {\n    // Your code here\n    return new int[]{};\n  }\n}\n`,
      cpp: `vector<int> twoSum(vector<int>& numbers, int target) {\n  // Your code here\n  return {};\n}\n`,
    },
    fnName: 'twoSum',
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [1, 2] },
      { args: [[2, 3, 4], 6], expected: [1, 3] },
      { args: [[-1, 0], -1], expected: [1, 2] },
    ],
  },
  {
    id: 'valid-palindrome',
    number: 125,
    title: 'Valid Palindrome',
    difficulty: 'Easy',
    skillId: 'two-pointers',
    methodIds: ['opposite-ends'],
    primaryMethodId: 'opposite-ends',
    xp: 35,
    timeLimitMin: 15,
    prompt: `A phrase is a palindrome if, after converting all uppercase to lowercase and removing all non-alphanumeric characters, it reads the same forward and backward.

Given a string \`s\`, return \`true\` if it is a palindrome.`,
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true' },
      { input: 's = "race a car"', output: 'false' },
    ],
    constraints: ['1 ≤ s.length ≤ 2·10⁵'],
    starters: {
      javascript: jsStarter(
        'function isPalindrome(s)',
        `  // METHOD: opposite-ends\n  let L = 0, R = s.length - 1;\n  const ok = c => /[a-z0-9]/i.test(c);\n  while (L < R) {\n    while (L < R && !ok(s[L])) L++;\n    while (L < R && !ok(s[R])) R--;\n    if (s[L].toLowerCase() !== s[R].toLowerCase()) return false;\n    L++; R--;\n  }\n  return true;\n`
      ),
      python: pyStarter(
        'def is_palindrome(s)',
        `    # METHOD: opposite-ends\n    L, R = 0, len(s) - 1\n    while L < R:\n        while L < R and not s[L].isalnum():\n            L += 1\n        while L < R and not s[R].isalnum():\n            R -= 1\n        if s[L].lower() != s[R].lower():\n            return False\n        L += 1\n        R -= 1\n    return True\n`
      ),
      java: `class Solution {\n  public boolean isPalindrome(String s) {\n    // Your code here\n    return false;\n  }\n}\n`,
      cpp: `bool isPalindrome(string s) {\n  // Your code here\n  return false;\n}\n`,
    },
    fnName: 'isPalindrome',
    tests: [
      { args: ['A man, a plan, a canal: Panama'], expected: true },
      { args: ['race a car'], expected: false },
      { args: [' '], expected: true },
    ],
  },
  {
    id: 'remove-duplicates',
    number: 26,
    title: 'Remove Duplicates from Sorted Array',
    difficulty: 'Easy',
    skillId: 'two-pointers',
    methodIds: ['same-direction', 'in-place-mutate'],
    primaryMethodId: 'same-direction',
    xp: 35,
    timeLimitMin: 15,
    prompt: `Given a sorted array \`nums\`, remove duplicates **in-place** so each unique element appears once. Return the new length \`k\`. The first \`k\` elements of \`nums\` should hold the result.`,
    examples: [
      { input: 'nums = [1,1,2]', output: '2  →  nums = [1,2,_]' },
      { input: 'nums = [0,0,1,1,1,2,2,3,3,4]', output: '5' },
    ],
    constraints: ['Array is sorted ascending'],
    starters: {
      javascript: jsStarter(
        'function removeDuplicates(nums)',
        `  // METHOD: same-direction\n  // WHY: slow writes uniques; fast scans ahead\n  if (nums.length === 0) return 0;\n  let slow = 0;\n  for (let fast = 1; fast < nums.length; fast++) {\n    if (nums[fast] !== nums[slow]) {\n      slow++;\n      nums[slow] = nums[fast];\n    }\n  }\n  return slow + 1;\n`
      ),
      python: pyStarter(
        'def remove_duplicates(nums)',
        `    # METHOD: same-direction\n    if not nums:\n        return 0\n    slow = 0\n    for fast in range(1, len(nums)):\n        if nums[fast] != nums[slow]:\n            slow += 1\n            nums[slow] = nums[fast]\n    return slow + 1\n`
      ),
      java: `class Solution {\n  public int removeDuplicates(int[] nums) {\n    // Your code here\n    return 0;\n  }\n}\n`,
      cpp: `int removeDuplicates(vector<int>& nums) {\n  // Your code here\n  return 0;\n}\n`,
    },
    fnName: 'removeDuplicates',
    tests: [
      { args: [[1, 1, 2]], expected: 2 },
      { args: [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]], expected: 5 },
      { args: [[1, 2, 3]], expected: 3 },
    ],
  },
  {
    id: 'max-avg-subarray',
    number: 643,
    title: 'Maximum Average Subarray I',
    difficulty: 'Easy',
    skillId: 'sliding-window',
    methodIds: ['fixed-window'],
    primaryMethodId: 'fixed-window',
    xp: 40,
    timeLimitMin: 20,
    prompt: `You are given an integer array \`nums\` consisting of \`n\` elements, and an integer \`k\`.

Find a contiguous subarray whose length is equal to \`k\` that has the maximum average value and return that average.`,
    examples: [
      { input: 'nums = [1,12,-5,-6,50,3], k = 4', output: '12.75' },
      { input: 'nums = [5], k = 1', output: '5.0' },
    ],
    constraints: ['1 ≤ k ≤ n ≤ 10⁵'],
    starters: {
      javascript: jsStarter(
        'function findMaxAverage(nums, k)',
        `  // METHOD: fixed-window\n  let sum = 0;\n  for (let i = 0; i < k; i++) sum += nums[i];\n  let best = sum;\n  for (let i = k; i < nums.length; i++) {\n    sum += nums[i] - nums[i - k];\n    best = Math.max(best, sum);\n  }\n  return best / k;\n`
      ),
      python: pyStarter(
        'def find_max_average(nums, k)',
        `    # METHOD: fixed-window\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]\n        best = max(best, window)\n    return best / k\n`
      ),
      java: `class Solution {\n  public double findMaxAverage(int[] nums, int k) {\n    // Your code here\n    return 0;\n  }\n}\n`,
      cpp: `double findMaxAverage(vector<int>& nums, int k) {\n  // Your code here\n  return 0;\n}\n`,
    },
    fnName: 'findMaxAverage',
    tests: [
      { args: [[1, 12, -5, -6, 50, 3], 4], expected: 12.75 },
      { args: [[5], 1], expected: 5 },
    ],
  },
  {
    id: 'longest-substr',
    number: 3,
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    skillId: 'sliding-window',
    methodIds: ['variable-window'],
    primaryMethodId: 'variable-window',
    xp: 55,
    timeLimitMin: 25,
    prompt: `Given a string \`s\`, find the length of the longest substring without repeating characters.`,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: '"abc"' },
      { input: 's = "bbbbb"', output: '1' },
      { input: 's = "pwwkew"', output: '3', explanation: '"wke"' },
    ],
    constraints: ['0 ≤ s.length ≤ 5·10⁴'],
    starters: {
      javascript: jsStarter(
        'function lengthOfLongestSubstring(s)',
        `  // METHOD: variable-window\n  // WHY: expand right; shrink left when a duplicate enters\n  const last = new Map();\n  let L = 0, best = 0;\n  for (let R = 0; R < s.length; R++) {\n    if (last.has(s[R]) && last.get(s[R]) >= L) {\n      L = last.get(s[R]) + 1;\n    }\n    last.set(s[R], R);\n    best = Math.max(best, R - L + 1);\n  }\n  return best;\n`
      ),
      python: pyStarter(
        'def length_of_longest_substring(s)',
        `    # METHOD: variable-window\n    last = {}\n    L = best = 0\n    for R, ch in enumerate(s):\n        if ch in last and last[ch] >= L:\n            L = last[ch] + 1\n        last[ch] = R\n        best = max(best, R - L + 1)\n    return best\n`
      ),
      java: `class Solution {\n  public int lengthOfLongestSubstring(String s) {\n    // Your code here\n    return 0;\n  }\n}\n`,
      cpp: `int lengthOfLongestSubstring(string s) {\n  // Your code here\n  return 0;\n}\n`,
    },
    fnName: 'lengthOfLongestSubstring',
    tests: [
      { args: ['abcabcbb'], expected: 3 },
      { args: ['bbbbb'], expected: 1 },
      { args: ['pwwkew'], expected: 3 },
      { args: [''], expected: 0 },
    ],
  },
  {
    id: 'binary-search',
    number: 704,
    title: 'Binary Search',
    difficulty: 'Easy',
    skillId: 'binary-search',
    methodIds: ['classic-bisect'],
    primaryMethodId: 'classic-bisect',
    xp: 35,
    timeLimitMin: 15,
    prompt: `Given a sorted array of integers \`nums\` (ascending) and an integer \`target\`, write a function to search \`target\` in \`nums\`. If found, return its index; otherwise return \`-1\`.

You must write an algorithm with \`O(log n)\` runtime.`,
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1' },
    ],
    constraints: ['All integers in nums are unique', 'nums is sorted ascending'],
    starters: {
      javascript: jsStarter(
        'function search(nums, target)',
        `  // METHOD: classic-bisect\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n`
      ),
      python: pyStarter(
        'def search(nums, target)',
        `    # METHOD: classic-bisect\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n`
      ),
      java: `class Solution {\n  public int search(int[] nums, int target) {\n    // Your code here\n    return -1;\n  }\n}\n`,
      cpp: `int search(vector<int>& nums, int target) {\n  // Your code here\n  return -1;\n}\n`,
    },
    fnName: 'search',
    tests: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { args: [[5], 5], expected: 0 },
    ],
  },
  {
    id: 'valid-parentheses',
    number: 20,
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    skillId: 'stacks',
    methodIds: ['paren-nesting'],
    primaryMethodId: 'paren-nesting',
    xp: 35,
    timeLimitMin: 15,
    prompt: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets are closed by the same type of brackets.
2. Open brackets are closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    constraints: ['1 ≤ s.length ≤ 10⁴'],
    starters: {
      javascript: jsStarter(
        'function isValid(s)',
        `  // METHOD: paren-nesting\n  const stack = [];\n  const pair = { ')': '(', ']': '[', '}': '{' };\n  for (const c of s) {\n    if (c === '(' || c === '[' || c === '{') stack.push(c);\n    else {\n      if (stack.pop() !== pair[c]) return false;\n    }\n  }\n  return stack.length === 0;\n`
      ),
      python: pyStarter(
        'def is_valid(s)',
        `    # METHOD: paren-nesting\n    stack = []\n    pair = {')': '(', ']': '[', '}': '{'}\n    for c in s:\n        if c in '([{':\n            stack.append(c)\n        else:\n            if not stack or stack.pop() != pair[c]:\n                return False\n    return not stack\n`
      ),
      java: `class Solution {\n  public boolean isValid(String s) {\n    // Your code here\n    return false;\n  }\n}\n`,
      cpp: `bool isValid(string s) {\n  // Your code here\n  return false;\n}\n`,
    },
    fnName: 'isValid',
    tests: [
      { args: ['()'], expected: true },
      { args: ['()[]{}'], expected: true },
      { args: ['(]'], expected: false },
      { args: ['([)]'], expected: false },
      { args: ['{[]}'], expected: true },
    ],
  },
  {
    id: 'reverse-list',
    number: 206,
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    skillId: 'linked-lists',
    methodIds: ['list-reverse'],
    primaryMethodId: 'list-reverse',
    xp: 40,
    timeLimitMin: 20,
    prompt: `Given the \`head\` of a singly linked list, reverse the list, and return the reversed list.

For the in-browser runner, represent the list as an array — your function should reverse the array in-place conceptually (return a new reversed array).`,
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', output: '[2,1]' },
    ],
    constraints: ['0 ≤ nodes ≤ 5000'],
    starters: {
      javascript: jsStarter(
        'function reverseList(head)',
        `  // METHOD: list-reverse\n  // Array stand-in for linked list nodes in this trainer\n  const arr = head.slice();\n  let L = 0, R = arr.length - 1;\n  while (L < R) {\n    [arr[L], arr[R]] = [arr[R], arr[L]];\n    L++; R--;\n  }\n  return arr;\n`
      ),
      python: pyStarter(
        'def reverse_list(head)',
        `    # METHOD: list-reverse\n    return list(reversed(head))\n`
      ),
      java: `class Solution {\n  public ListNode reverseList(ListNode head) {\n    // Your code here\n    return head;\n  }\n}\n`,
      cpp: `ListNode* reverseList(ListNode* head) {\n  // Your code here\n  return head;\n}\n`,
    },
    fnName: 'reverseList',
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { args: [[1, 2]], expected: [2, 1] },
      { args: [[]], expected: [] },
    ],
  },
  {
    id: 'max-depth',
    number: 104,
    title: 'Maximum Depth of Binary Tree',
    difficulty: 'Easy',
    skillId: 'trees',
    methodIds: ['tree-dfs'],
    primaryMethodId: 'tree-dfs',
    xp: 40,
    timeLimitMin: 15,
    prompt: `Given the \`root\` of a binary tree, return its maximum depth.

A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.

For the runner, trees are level-order arrays (\`null\` for missing children).`,
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
      { input: 'root = [1,null,2]', output: '2' },
    ],
    constraints: ['0 ≤ nodes ≤ 10⁴'],
    starters: {
      javascript: `/**\n * METHOD: tree-dfs\n * WHY: depth(node) = 1 + max(depth(left), depth(right))\n * Tree input is a level-order array; helper builds nodes.\n */\nfunction TreeNode(val, left, right) {\n  this.val = val;\n  this.left = left ?? null;\n  this.right = right ?? null;\n}\n\nfunction buildTree(arr) {\n  if (!arr || arr.length === 0 || arr[0] == null) return null;\n  const root = new TreeNode(arr[0]);\n  const q = [root];\n  let i = 1;\n  while (q.length && i < arr.length) {\n    const node = q.shift();\n    if (i < arr.length && arr[i] != null) {\n      node.left = new TreeNode(arr[i]);\n      q.push(node.left);\n    }\n    i++;\n    if (i < arr.length && arr[i] != null) {\n      node.right = new TreeNode(arr[i]);\n      q.push(node.right);\n    }\n    i++;\n  }\n  return root;\n}\n\nfunction maxDepth(arr) {\n  const root = buildTree(arr);\n  function dfs(node) {\n    if (!node) return 0;\n    return 1 + Math.max(dfs(node.left), dfs(node.right));\n  }\n  return dfs(root);\n}\n`,
      python: pyStarter('def max_depth(arr)', '    # Build tree mentally; for trainer return depth of level-order array\n    # METHOD: tree-dfs\n    if not arr:\n        return 0\n    # Simplified: count levels in level-order with nulls\n    from collections import deque\n    class Node:\n        def __init__(self, v):\n            self.val, self.left, self.right = v, None, None\n    if arr[0] is None:\n        return 0\n    root = Node(arr[0])\n    q = deque([root])\n    i = 1\n    while q and i < len(arr):\n        node = q.popleft()\n        if i < len(arr) and arr[i] is not None:\n            node.left = Node(arr[i]); q.append(node.left)\n        i += 1\n        if i < len(arr) and arr[i] is not None:\n            node.right = Node(arr[i]); q.append(node.right)\n        i += 1\n    def dfs(n):\n        if not n: return 0\n        return 1 + max(dfs(n.left), dfs(n.right))\n    return dfs(root)\n'),
      java: `class Solution {\n  public int maxDepth(TreeNode root) {\n    // Your code here\n    return 0;\n  }\n}\n`,
      cpp: `int maxDepth(TreeNode* root) {\n  // Your code here\n  return 0;\n}\n`,
    },
    fnName: 'maxDepth',
    tests: [
      { args: [[3, 9, 20, null, null, 15, 7]], expected: 3 },
      { args: [[1, null, 2]], expected: 2 },
      { args: [[]], expected: 0 },
    ],
  },
  {
    id: 'num-islands',
    number: 200,
    title: 'Number of Islands',
    difficulty: 'Medium',
    skillId: 'graphs',
    methodIds: ['graph-dfs'],
    primaryMethodId: 'graph-dfs',
    xp: 60,
    timeLimitMin: 30,
    prompt: `Given an \`m x n\` 2D binary grid which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.`,
    examples: [
      {
        input: `grid = [\n  ["1","1","0","0","0"],\n  ["1","1","0","0","0"],\n  ["0","0","1","0","0"],\n  ["0","0","0","1","1"]\n]`,
        output: '3',
      },
    ],
    constraints: ['1 ≤ m, n ≤ 300'],
    starters: {
      javascript: jsStarter(
        'function numIslands(grid)',
        `  // METHOD: graph-dfs\n  // WHY: each unvisited land starts a component; flood-fill marks it\n  if (!grid.length) return 0;\n  const rows = grid.length, cols = grid[0].length;\n  const g = grid.map(r => r.slice());\n  function dfs(r, c) {\n    if (r < 0 || c < 0 || r >= rows || c >= cols || g[r][c] !== '1') return;\n    g[r][c] = '0';\n    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);\n  }\n  let count = 0;\n  for (let r = 0; r < rows; r++) {\n    for (let c = 0; c < cols; c++) {\n      if (g[r][c] === '1') { count++; dfs(r, c); }\n    }\n  }\n  return count;\n`
      ),
      python: pyStarter(
        'def num_islands(grid)',
        `    # METHOD: graph-dfs\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    g = [row[:] for row in grid]\n    def dfs(r, c):\n        if r < 0 or c < 0 or r >= rows or c >= cols or g[r][c] != '1':\n            return\n        g[r][c] = '0'\n        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if g[r][c] == '1':\n                count += 1\n                dfs(r, c)\n    return count\n`
      ),
      java: `class Solution {\n  public int numIslands(char[][] grid) {\n    // Your code here\n    return 0;\n  }\n}\n`,
      cpp: `int numIslands(vector<vector<char>>& grid) {\n  // Your code here\n  return 0;\n}\n`,
    },
    fnName: 'numIslands',
    tests: [
      {
        args: [[
          ['1', '1', '0', '0', '0'],
          ['1', '1', '0', '0', '0'],
          ['0', '0', '1', '0', '0'],
          ['0', '0', '0', '1', '1'],
        ]],
        expected: 3,
      },
      {
        args: [[['1', '1', '1'], ['0', '1', '0'], ['1', '1', '1']]],
        expected: 1,
      },
    ],
  },
  {
    id: 'top-k-frequent',
    number: 347,
    title: 'Top K Frequent Elements',
    difficulty: 'Medium',
    skillId: 'heaps',
    methodIds: ['top-k', 'frequency-count'],
    primaryMethodId: 'top-k',
    xp: 55,
    timeLimitMin: 25,
    prompt: `Given an integer array \`nums\` and an integer \`k\`, return the \`k\` most frequent elements. You may return the answer in any order.`,
    examples: [
      { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]' },
      { input: 'nums = [1], k = 1', output: '[1]' },
    ],
    constraints: ['1 ≤ k ≤ number of unique elements'],
    starters: {
      javascript: jsStarter(
        'function topKFrequent(nums, k)',
        `  // METHOD: top-k + frequency-count\n  // WHY: count first, then bucket by frequency (heap stand-in)\n  const freq = new Map();\n  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);\n  const buckets = Array.from({ length: nums.length + 1 }, () => []);\n  for (const [n, f] of freq) buckets[f].push(n);\n  const res = [];\n  for (let f = buckets.length - 1; f >= 0 && res.length < k; f--) {\n    for (const n of buckets[f]) {\n      res.push(n);\n      if (res.length === k) return res;\n    }\n  }\n  return res;\n`
      ),
      python: pyStarter(
        'def top_k_frequent(nums, k)',
        `    # METHOD: top-k + frequency-count\n    from collections import Counter\n    import heapq\n    freq = Counter(nums)\n    return [n for n, _ in heapq.nlargest(k, freq.items(), key=lambda x: x[1])]\n`
      ),
      java: `class Solution {\n  public int[] topKFrequent(int[] nums, int k) {\n    // Your code here\n    return new int[]{};\n  }\n}\n`,
      cpp: `vector<int> topKFrequent(vector<int>& nums, int k) {\n  // Your code here\n  return {};\n}\n`,
    },
    fnName: 'topKFrequent',
    tests: [
      { args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2], unordered: true },
      { args: [[1], 1], expected: [1] },
    ],
  },
  {
    id: 'climbing-stairs',
    number: 70,
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    skillId: 'dp',
    methodIds: ['1d-dp'],
    primaryMethodId: '1d-dp',
    xp: 40,
    timeLimitMin: 15,
    prompt: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb \`1\` or \`2\` steps. In how many distinct ways can you climb to the top?`,
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1 or 2' },
      { input: 'n = 3', output: '3' },
    ],
    constraints: ['1 ≤ n ≤ 45'],
    starters: {
      javascript: jsStarter(
        'function climbStairs(n)',
        `  // METHOD: 1d-dp\n  // WHY: ways(n) = ways(n-1) + ways(n-2) — Fibonacci\n  if (n <= 2) return n;\n  let a = 1, b = 2;\n  for (let i = 3; i <= n; i++) {\n    const next = a + b;\n    a = b;\n    b = next;\n  }\n  return b;\n`
      ),
      python: pyStarter(
        'def climb_stairs(n)',
        `    # METHOD: 1d-dp\n    if n <= 2:\n        return n\n    a, b = 1, 2\n    for _ in range(3, n + 1):\n        a, b = b, a + b\n    return b\n`
      ),
      java: `class Solution {\n  public int climbStairs(int n) {\n    // Your code here\n    return 0;\n  }\n}\n`,
      cpp: `int climbStairs(int n) {\n  // Your code here\n  return 0;\n}\n`,
    },
    fnName: 'climbStairs',
    tests: [
      { args: [2], expected: 2 },
      { args: [3], expected: 3 },
      { args: [5], expected: 8 },
    ],
  },
  {
    id: 'group-anagrams',
    number: 49,
    title: 'Group Anagrams',
    difficulty: 'Medium',
    skillId: 'hashmaps',
    methodIds: ['grouping', 'frequency-count'],
    primaryMethodId: 'grouping',
    xp: 50,
    timeLimitMin: 25,
    prompt: `Given an array of strings \`strs\`, group the anagrams together. You can return the answer in any order.`,
    examples: [
      {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
      },
    ],
    constraints: ['1 ≤ strs.length ≤ 10⁴', 'strs[i] consists of lowercase letters'],
    starters: {
      javascript: jsStarter(
        'function groupAnagrams(strs)',
        `  // METHOD: grouping\n  // WHY: sorted string is a stable anagram key\n  const map = new Map();\n  for (const s of strs) {\n    const key = s.split('').sort().join('');\n    if (!map.has(key)) map.set(key, []);\n    map.get(key).push(s);\n  }\n  return Array.from(map.values());\n`
      ),
      python: pyStarter(
        'def group_anagrams(strs)',
        `    # METHOD: grouping\n    from collections import defaultdict\n    groups = defaultdict(list)\n    for s in strs:\n        key = ''.join(sorted(s))\n        groups[key].append(s)\n    return list(groups.values())\n`
      ),
      java: `class Solution {\n  public List<List<String>> groupAnagrams(String[] strs) {\n    // Your code here\n    return List.of();\n  }\n}\n`,
      cpp: `vector<vector<string>> groupAnagrams(vector<string>& strs) {\n  // Your code here\n  return {};\n}\n`,
    },
    fnName: 'groupAnagrams',
    tests: [
      {
        args: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']],
        expected: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']],
        unorderedGroups: true,
      },
    ],
  },
];

// ——— helpers ———

export function getSkill(id) {
  return skills.find((s) => s.id === id);
}

export function getMethod(id) {
  return methods.find((m) => m.id === id);
}

export function getProblem(id) {
  return problems.find((p) => p.id === id);
}

export function methodsForSkill(skillId) {
  return methods.filter((m) => m.skillId === skillId);
}

export function problemsForMethod(methodId) {
  return problems.filter((p) => p.methodIds.includes(methodId));
}

export function problemsForSkill(skillId) {
  return problems.filter((p) => p.skillId === skillId);
}

export function getSkillProgression() {
  const tiers = {};
  for (const s of skills) {
    if (!tiers[s.tier]) tiers[s.tier] = [];
    tiers[s.tier].push(s);
  }
  return Object.entries(tiers)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([tier, list]) => ({ tier: Number(tier), skills: list }));
}
