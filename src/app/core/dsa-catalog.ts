import { DsaTopic } from './visualizer.models';

export const DSA_TOPICS: DsaTopic[] = [
  { id: 'bubble-sort', title: 'Bubble sort', chapter: 'Sorting', kind: 'array', pattern: 'Sorting', patternIcon: 'two-pointers', runnerKey: 'bubble-sort', time: 'O(n²)', space: 'O(1)', summary: 'Repeatedly compare neighbors; move the largest unsorted value to the right edge.', sample: { nums: [7, 3, 8, 2, 5, 1] } },
  { id: 'binary-search', title: 'Binary search', chapter: 'Binary search', kind: 'array', pattern: 'Binary search', patternIcon: 'binary-search', runnerKey: 'binary-search', time: 'O(log n)', space: 'O(1)', summary: 'Discard half of the remaining sorted range after each midpoint comparison.', sample: { nums: [2, 5, 8, 12, 16, 23, 38, 56], target: 23 } },
  { id: 'two-sum', title: 'Two sum · sorted', chapter: 'Arrays', kind: 'array', pattern: 'Two pointers', patternIcon: 'two-pointers', runnerKey: 'two-sum', time: 'O(n)', space: 'O(1)', summary: 'Move the left or right pointer based on whether the current sum is too small or too large.', sample: { nums: [1, 3, 4, 6, 8, 11], target: 10 } },
  { id: 'sliding-window', title: 'Maximum window sum', chapter: 'Arrays', kind: 'array', pattern: 'Sliding window', patternIcon: 'two-pointers', runnerKey: 'sliding-window', time: 'O(n)', space: 'O(1)', summary: 'Keep a fixed-size window and update its sum in constant time as it slides.', sample: { nums: [4, 2, 7, 1, 8, 3], size: 3 } },
  { id: 'linked-list-cycle', title: 'Cycle detection', chapter: 'Linked lists', kind: 'linked-list', pattern: 'Fast & slow pointers', patternIcon: 'linked-list', runnerKey: 'linked-list-cycle', time: 'O(n)', space: 'O(1)', summary: 'A fast pointer moves twice as quickly as slow; a meeting proves a cycle exists.', sample: { nums: [4, 2, 7, 1, 8, 3] } },
  { id: 'tree-bfs', title: 'Level-order traversal', chapter: 'Trees', kind: 'tree', pattern: 'BFS / DFS', patternIcon: 'trees-graphs', runnerKey: 'tree-traversal', time: 'O(n)', space: 'O(w)', summary: 'Visit each level with a queue before advancing to the next depth.', sample: { root: { value: 8, left: { value: 4, left: { value: 2 }, right: { value: 6 } }, right: { value: 12, left: { value: 10 }, right: { value: 14 } } } } },
  { id: 'graph-bfs', title: 'Breadth-first search', chapter: 'Graphs', kind: 'graph', pattern: 'BFS / DFS', patternIcon: 'trees-graphs', runnerKey: 'graph-bfs', time: 'O(V + E)', space: 'O(V)', summary: 'Explore the frontier in layers, marking each node when it is first discovered.', sample: { adjacency: [[1, 2], [0, 3], [0, 3], [1, 2]], start: 0 } },
  { id: 'fibonacci-dp', title: 'Fibonacci · tabulation', chapter: 'Dynamic programming', kind: 'dp-table', pattern: 'Dynamic programming', patternIcon: 'dp-grid', runnerKey: 'fibonacci', time: 'O(n)', space: 'O(n)', summary: 'Store each solved subproblem and reuse the two previous values to build the next.', sample: { n: 8 } },
  { id: 'matrix-search', title: 'Search a matrix', chapter: 'Binary search', kind: 'matrix', pattern: 'Binary search', patternIcon: 'binary-search', runnerKey: 'search-matrix', time: 'O(log mn)', space: 'O(1)', summary: 'Treat a row-and-column sorted matrix as a monotonic search space.', sample: { matrix: [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], target: 9 } },
  { id: 'trie-prefix', title: 'Prefix lookup', chapter: 'Tries', kind: 'trie', pattern: 'Trie', patternIcon: 'trie', runnerKey: 'trie-prefix', time: 'O(L)', space: 'O(ΣL)', summary: 'Follow one edge per character; shared prefixes reuse the same path.', sample: { word: 'tree' } },
];

export const LEGACY_TOPICS: DsaTopic[] = [
  { id: 'array-operations', title: 'Array operations', chapter: 'Arrays', kind: 'array', pattern: 'Data structure', patternIcon: 'two-pointers', runnerKey: 'legacy-array', time: 'O(1) – O(n)', space: 'O(n)', summary: 'Explore indexed storage, contiguous memory, and the everyday operations arrays make possible.', sample: { nums: [8, 3, 6, 2, 9, 4] } },
  { id: 'matrix-operations', title: 'Matrix operations', chapter: 'Arrays', kind: 'matrix', pattern: 'Data structure', patternIcon: 'binary-search', runnerKey: 'legacy-matrix', time: 'O(rows × cols)', space: 'O(rows × cols)', summary: 'Read a two-dimensional array by row and column; explore neighbors, diagonals, and transposition.', sample: { matrix: [[2, 4, 6, 8], [1, 3, 5, 7], [9, 10, 11, 12], [13, 14, 15, 16]], target: 5 } },
  { id: 'stack-operations', title: 'Stack · LIFO', chapter: 'Stack & queue', kind: 'stack', pattern: 'Data structure', patternIcon: 'monotonic-stack', runnerKey: 'legacy-stack', time: 'O(1)', space: 'O(n)', summary: 'Push and pop at the top: the last value in is the first one out.', sample: { nums: [4, 7, 2, 9, 5] } },
  { id: 'queue-operations', title: 'Queue · FIFO', chapter: 'Stack & queue', kind: 'queue', pattern: 'Data structure', patternIcon: 'linked-list', runnerKey: 'legacy-queue', time: 'O(1)', space: 'O(n)', summary: 'Add values at the rear and remove them from the front, in arrival order.', sample: { nums: [6, 1, 8, 3, 5] } },
  { id: 'linked-list-operations', title: 'Linked list operations', chapter: 'Linked lists', kind: 'linked-list', pattern: 'Data structure', patternIcon: 'linked-list', runnerKey: 'legacy-linked-list', time: 'O(n)', space: 'O(n)', summary: 'Follow node-to-node references through a sequence that does not need contiguous memory.', sample: { nums: [12, 4, 9, 1, 7] } },
  { id: 'tree-structure', title: 'Binary tree structure', chapter: 'Trees', kind: 'tree', pattern: 'Data structure', patternIcon: 'trees-graphs', runnerKey: 'legacy-tree', time: 'O(n)', space: 'O(n)', summary: 'See how a root, child links, and leaves form a hierarchical structure.', sample: { nums: [8, 4, 12, 2, 6, 10, 14] } },
  { id: 'graph-structure', title: 'Graph structure', chapter: 'Graphs', kind: 'graph', pattern: 'Data structure', patternIcon: 'trees-graphs', runnerKey: 'legacy-graph', time: 'O(V + E)', space: 'O(V + E)', summary: 'Represent vertices and connections, then explore the frontier with breadth-first search.', sample: { nums: [0, 1, 2, 3, 4, 5] } },
  { id: 'trie-operations', title: 'Trie · prefix tree', chapter: 'Tries', kind: 'trie', pattern: 'Data structure', patternIcon: 'trie', runnerKey: 'legacy-trie', time: 'O(L)', space: 'O(ΣL)', summary: 'Store words by sharing their prefixes and traverse one character at a time.', sample: { word: 'tree' } },
];

export const CHAPTERS = [
  'Basics',
  'Sorting',
  'Arrays',
  'Binary search',
  'Strings',
  'Linked lists',
  'Recursion & backtracking',
  'Bit manipulation',
  'Stack & queue',
  'Sliding window & two pointers',
  'Heaps',
  'Greedy',
  'Trees',
  'Graphs',
  'Dynamic programming',
  'Tries',
  'Advanced strings',
];
export const PATTERNS = [...new Set([
  ...LEGACY_TOPICS.map((topic) => topic.pattern),
  ...DSA_TOPICS.map((topic) => topic.pattern),
  'Two pointers',
  'Binary search',
  'Monotonic stack / queue',
  'Fast / slow pointers',
  'BFS / DFS',
  'Dynamic programming',
  'Backtracking',
  'Greedy',
  'Trie',
])];
