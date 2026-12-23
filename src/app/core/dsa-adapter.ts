import { DSA_TOPICS, LEGACY_TOPICS } from './dsa-catalog';
import { originalLearningSections } from './legacy-learning-content';
import { DsaTopic, EMPTY_STATE, TraceFrame, VisualizerState, VisualizerStateKind } from './visualizer.models';

const CHAPTER_NAMES: Record<string, string> = {
  '01-basics': 'Basics',
  '02-sorting': 'Sorting',
  '03-arrays': 'Arrays',
  '04-binary-search': 'Binary search',
  '05-strings': 'Strings',
  '06-linked-list': 'Linked lists',
  '07-recursion-backtracking': 'Recursion & backtracking',
  '08-bit-manipulation': 'Bit manipulation',
  '09-stack-queue': 'Stack & queue',
  '10-sliding-window-two-pointers': 'Sliding window & two pointers',
  '11-heaps': 'Heaps',
  '12-greedy': 'Greedy',
  '13-trees': 'Trees',
  '14-graphs': 'Graphs',
  '15-dp': 'Dynamic programming',
  '16-tries': 'Tries',
  '17-strings-advanced': 'Advanced strings',
};

function sampleForRunner(runnerKey: string, kind: VisualizerStateKind): Record<string, unknown> {
  const samples: Record<string, Record<string, unknown>> = {
    sieve: { n: 24 },
    frequency: { nums: [4, 2, 4, 7, 2, 4] },
    fibonacci: { n: 7 },
    'bubble-sort': { nums: [9, 3, 7, 1, 6, 2] },
    'selection-sort': { nums: [8, 4, 6, 2, 9, 1] },
    'insertion-sort': { nums: [5, 2, 4, 1, 3] },
    'merge-sort': { nums: [12, 4, 7, 3, 10, 2] },
    'quick-sort': { nums: [11, 6, 3, 9, 2, 8] },
    'heap-sort': { nums: [14, 5, 11, 2, 9, 7] },
    'counting-sort': { nums: [4, 1, 3, 4, 2, 1] },
    'radix-sort': { nums: [170, 45, 75, 90, 802, 24] },
    'prefix-sum': { nums: [3, 1, 4, 2, 5] },
    kadane: { nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
    'dutch-national-flag': { nums: [2, 0, 1, 2, 1, 0] },
    'merge-intervals': { intervals: [[1, 3], [2, 6], [8, 10], [9, 12]] },
    'rotate-matrix': { matrix: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
    'binary-search': { nums: [2, 5, 8, 12, 16, 23, 38], target: 16 },
    'binary-search-answer': { nums: [3, 1, 4, 1, 5], low: 1, high: 20 },
    'search-matrix': { matrix: [[1, 4, 7], [2, 5, 8], [3, 6, 9]], target: 5 },
    'anagram-palindrome': { text: 'carrace', other: 'racecar' },
    'linked-list-cycle': { nums: [10, 20, 30, 40, 50], cycle: true },
    subsets: { nums: [2, 4, 6] },
    permutations: { nums: [1, 3, 5] },
    'power-set-mask': { nums: [1, 2, 4] },
    'next-greater': { nums: [2, 1, 5, 3, 4] },
    'sliding-window': { nums: [4, 2, 7, 1, 8, 3], size: 3 },
    'top-k': { nums: [8, 1, 5, 3, 9, 2], k: 3 },
    'jump-game': { nums: [2, 3, 1, 1, 4] },
    'tree-traversal': { root: { value: 8, left: { value: 4, left: { value: 2 }, right: { value: 6 } }, right: { value: 12, left: { value: 10 }, right: { value: 14 } } } },
    'graph-bfs': { adjacency: [[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]], start: 0 },
    lis: { nums: [10, 9, 2, 5, 3, 7, 101, 18] },
    trie: { words: ['tree', 'trie', 'trip', 'algo'], query: 'trie', prefix: 'tri' },
    kmp: { text: 'ababcabcabababd', pattern: 'ababd' },
    'n-queens': { n: 4 },
    sudoku: { board: [
      [5, 3, 4, 6, 7, 8, 9, 1, 2], [6, 7, 2, 1, 9, 5, 3, 4, 8],
      [1, 9, 8, 3, 4, 2, 5, 6, 7], [8, 5, 9, 7, 6, 1, 4, 2, 3],
      [4, 2, 6, 8, 5, 3, 7, 9, 1], [7, 1, 3, 9, 2, 4, 8, 5, 6],
      [9, 6, 1, 5, 3, 7, 2, 8, 4], [2, 8, 7, 4, 1, 9, 6, 3, 5],
      [3, 4, 5, 2, 8, 6, 1, 7, 0],
    ] },
    dijkstra: { adjacency: [[[1, 4], [2, 1]], [[0, 4], [2, 2], [3, 1]], [[0, 1], [1, 2], [3, 5]], [[1, 1], [2, 5]]], start: 0 },
    'bellman-ford': { vertices: 5, source: 0, edges: [[0, 1, 6], [0, 2, 7], [1, 2, 8], [1, 3, 5], [2, 4, 9], [3, 4, -2]] },
    'floyd-warshall': { matrix: [[0, 3, 99], [99, 0, 2], [4, 99, 0]] },
    knapsack: { weights: [2, 3, 4, 5], values: [3, 4, 5, 8], capacity: 8 },
    lcs: { a: 'stone', b: 'longest' },
    'z-function': { text: 'aabcaabxaaaz' },
    'rabin-karp': { text: 'abracadabra', pattern: 'abra' },
    manacher: { text: 'babad' },
  };
  const sample = samples[runnerKey];
  if (sample) return sample;
  const seed = [...runnerKey].reduce((total, char) => total + char.charCodeAt(0), 0);
  const nums = [0, 1, 2, 3, 4].map((offset) => ((seed + offset * 7) % 19) - 6);
  if (kind === 'matrix') return { matrix: [nums.slice(0, 3), nums.slice(1, 4), nums.slice(2, 5)] };
  if (kind === 'dp-table') return { n: 6, nums };
  if (kind === 'trie') return { words: ['map', 'mask', 'maze'], query: 'mask', prefix: 'ma' };
  if (kind === 'graph') return { adjacency: [[1, 2], [0, 3], [0, 3], [1, 2]], start: 0 };
  if (kind === 'linked-list') return { nums, cycle: true };
  if (kind === 'tree') return { root: { value: nums[0], left: { value: nums[1] }, right: { value: nums[2] } } };
  return { nums };
}

export async function loadPackageCatalog(): Promise<DsaTopic[]> {
  const localCatalog = [...DSA_TOPICS, ...LEGACY_TOPICS].map((topic) => ({
    ...topic,
    learningSections: originalLearningSections(topic.runnerKey, topic.kind),
  }));
  try {
    const [a2z, patterns] = await Promise.all([
      import('@raj-rathod/dsa-methods/a2z'),
      import('@raj-rathod/dsa-methods/patterns').catch(() => undefined),
    ]);
    void patterns;
    const source = (a2z as unknown as Record<string, unknown>)['A2Z_CATALOG'];
    if (!Array.isArray(source)) return localCatalog;
    const localByRunner = new Map([...DSA_TOPICS, ...LEGACY_TOPICS].map((topic) => [topic.runnerKey, topic]));
    const packageTopics: DsaTopic[] = source.flatMap((entry): DsaTopic[] => {
      if (!isRecord(entry) || typeof entry['runnerKey'] !== 'string') return [];
      const runnerKey = entry['runnerKey'];
      const local = localByRunner.get(runnerKey);
      const rawKind = entry['stateKind'];
      const kind: VisualizerStateKind = ['array', 'matrix', 'linked-list', 'tree', 'graph', 'dp-table', 'trie'].includes(String(rawKind))
        ? rawKind as VisualizerStateKind
        : local?.kind ?? 'array';
      const rawPatterns = Array.isArray(entry['patterns']) ? entry['patterns'] : [];
      const pattern = rawPatterns.find((value): value is string => typeof value === 'string') ?? local?.pattern ?? 'A2Z patterns';
      const chapterKey = typeof entry['chapter'] === 'string' ? entry['chapter'] : '';
      const chapter = CHAPTER_NAMES[chapterKey] ?? local?.chapter ?? 'Basics';
      const title = typeof entry['title'] === 'string' ? entry['title'] : local?.title ?? runnerKey;
      const sample = sampleForRunner(runnerKey, kind);
      return [{
        id: runnerKey,
        runnerKey,
        title,
        chapter,
        kind,
        pattern,
        patternIcon: local?.patternIcon ?? patternIcon(pattern),
        time: typeof entry['timeComplexity'] === 'string' ? entry['timeComplexity'] : local?.time ?? 'Varies',
        space: typeof entry['spaceComplexity'] === 'string' ? entry['spaceComplexity'] : local?.space ?? 'Varies',
        summary: local?.summary ?? (typeof entry['topic'] === 'string' ? entry['topic'] : `Explore ${title.toLowerCase()} one decision at a time.`),
        sample,
      }];
    });
    const uniquePackageTopics = [...new Map(packageTopics.map((topic) => [topic.id, topic])).values()];
    return [...uniquePackageTopics, ...DSA_TOPICS, ...LEGACY_TOPICS]
      .filter((topic, index, all) => all.findIndex((candidate) => candidate.id === topic.id) === index)
      .map((topic) => ({
        ...topic,
        learningSections: originalLearningSections(topic.runnerKey, topic.kind),
      }));
  } catch {
    return localCatalog;
  }
}

function patternIcon(pattern: string): string {
  const value = pattern.toLowerCase();
  if (value.includes('binary')) return 'binary-search';
  if (value.includes('stack') || value.includes('queue')) return 'monotonic-stack';
  if (value.includes('linked') || value.includes('fast') || value.includes('slow')) return 'linked-list';
  if (value.includes('tree') || value.includes('graph') || value.includes('bfs') || value.includes('dfs')) return 'trees-graphs';
  if (value.includes('dp') || value.includes('dynamic')) return 'dp-grid';
  if (value.includes('trie')) return 'trie';
  return 'two-pointers';
}

function readNumberArray(input: Record<string, unknown>, fallback: number[]): number[] {
  const candidate = input['nums'] ?? input['values'] ?? input['array'];
  return Array.isArray(candidate) && candidate.every((value) => typeof value === 'number') ? [...candidate] : [...fallback];
}

function frame(
  kind: VisualizerStateKind,
  note: string,
  options: Partial<VisualizerState>,
  comparisons = 0,
  swaps = 0,
  ops = 0,
): TraceFrame {
  return {
    state: { ...EMPTY_STATE(kind), ...options },
    note,
    metrics: { comparisons, swaps, ops },
  };
}

function makeNodes(labels: string[], status: string[] = []): VisualizerState['nodes'] {
  return labels.map((label, index) => ({
    id: String(index),
    label,
    x: labels.length === 1 ? 50 : 10 + (index % 4) * 26,
    y: labels.length <= 4 ? 50 : 24 + Math.floor(index / 4) * 38,
    status: (status[index] as VisualizerState['nodes'][number]['status']) ?? 'default',
  }));
}

export function createLocalTrace(topic: DsaTopic, rawInput: Record<string, unknown> = topic.sample): TraceFrame[] {
  const input = { ...topic.sample, ...rawInput };
  if (topic.kind === 'matrix' || topic.kind === 'dp-table') {
    const matrixValue = input['matrix'];
    const requestedSize = Number(input['n'] ?? 8);
    const tableSize = Number.isInteger(requestedSize) ? Math.max(2, Math.min(21, requestedSize + 1)) : 9;
    const matrix = Array.isArray(matrixValue)
      ? matrixValue.filter((row): row is number[] => Array.isArray(row) && row.every((value) => typeof value === 'number')).map((row) => [...row])
      : topic.kind === 'dp-table'
        ? Array.from({ length: tableSize }, (_, row) =>
            Array.from({ length: 2 }, (_, col) => row < 2 ? row : (col === 0 ? row - 1 : row - 2) + (col === 1 ? 1 : 0)))
        : [];
    if (topic.kind === 'dp-table' && (topic.id === 'fibonacci-dp' || topic.runnerKey === 'fibonacci')) {
      const values = [0, 1];
      for (let i = 2; i < matrix.length; i++) values.push(values[i - 1] + values[i - 2]);
      const frames = [frame(topic.kind, 'Initialize the two base cases.', { matrix: [[0, 0], [1, 1]], activeCell: [1, 1] }, 0, 0, 2)];
      for (let i = 2; i < values.length; i++) {
        const next = values.slice(0, i + 1).map((value, row) => [row, value]);
        frames.push(frame(topic.kind, `Combine the two solved subproblems to compute F(${i}).`, {
          matrix: next, activeCell: [i, 1], dependencies: [`${i - 1},1`, `${i - 2},1`],
        }, 2 * (i - 1), 0, i));
      }
      return frames;
    }
    if (topic.kind === 'dp-table') {
      return matrix.flatMap((row, rowIndex) => row.map((_, colIndex) => frame(topic.kind, `Fill the table cell at row ${rowIndex}, column ${colIndex}.`, {
        matrix, activeCell: [rowIndex, colIndex], dependencies: [`${Math.max(0, rowIndex - 1)},${colIndex}`],
      }, 0, 0, rowIndex * (row.length || 1) + colIndex + 1)));
    }
    if (topic.runnerKey !== 'search-matrix' && topic.id !== 'matrix-search') {
      const cols = matrix[0]?.length ?? 0;
      return matrix.flatMap((row, rowIndex) => row.map((_, colIndex) => frame(topic.kind, `Inspect the matrix cell at row ${rowIndex}, column ${colIndex}.`, {
        matrix, activeCell: [rowIndex, colIndex], highlights: [rowIndex * cols + colIndex],
      }, 0, 0, rowIndex * cols + colIndex + 1)));
    }
    const target = Number(input['target'] ?? 9);
    const rows = matrix.length;
    const cols = matrix[0]?.length ?? 0;
    const frames: TraceFrame[] = [];
    let top = 0;
    let col = cols - 1;
    let comparisons = 0;
    while (top < rows && col >= 0) {
      const value = matrix[top][col];
      comparisons++;
      frames.push(frame(topic.kind, `${value} ${value === target ? 'matches the target.' : value > target ? 'is too large; move left.' : 'is too small; move down.'}`, {
        matrix, activeCell: [top, col], highlights: [top * cols + col],
      }, comparisons, 0, comparisons));
      if (value === target) break;
      if (value > target) col--; else top++;
    }
    return frames.length ? frames : [frame(topic.kind, 'Add a matrix to generate a trace.', { matrix })];
  }

  if (topic.kind === 'tree' || topic.kind === 'graph' || topic.kind === 'trie' || topic.kind === 'linked-list') {
    const values = readNumberArray(input, [8, 4, 12, 2, 6, 10, 14]);
    const labels = topic.kind === 'trie' ? [...String(input['word'] ?? 'tree')] : values.map(String);
    const statuses = labels.map((_, index) => index === 0 ? 'active' : 'frontier');
    const nodes = topic.kind === 'tree'
      ? labels.map((label, index) => {
          const depth = Math.floor(Math.log2(index + 1));
          const slot = index - (2 ** depth - 1);
          return { id: String(index), label, x: (slot + 0.5) * 100 / (2 ** depth), y: 12 + depth * 27, status: (statuses[index] as VisualizerState['nodes'][number]['status']) ?? 'default' };
        })
      : topic.kind === 'graph'
        ? labels.map((label, index) => {
            const angle = -Math.PI / 2 + index * 2 * Math.PI / Math.max(1, labels.length);
            return { id: String(index), label, x: 50 + 34 * Math.cos(angle), y: 50 + 34 * Math.sin(angle), status: (statuses[index] as VisualizerState['nodes'][number]['status']) ?? 'default' };
          })
        : makeNodes(labels, statuses);
    const suppliedEdges = input['edges'];
    const edgePairs = Array.isArray(suppliedEdges)
      ? suppliedEdges.flatMap((edge): [number, number][] => Array.isArray(edge) && edge.length >= 2 && Number.isInteger(edge[0]) && Number.isInteger(edge[1]) ? [[edge[0], edge[1]]] : [])
      : [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5]];
    const edges = topic.kind === 'graph'
      ? edgePairs.filter(([from, to]) => from >= 0 && to >= 0 && from < nodes.length && to < nodes.length)
        .map(([from, to]) => ({ from: String(from), to: String(to) }))
      : nodes.slice(1).map((node, index) => ({ from: nodes[topic.kind === 'tree' ? Math.floor(index / 2) : index].id, to: node.id }));
    if (topic.kind === 'linked-list') {
      const listNodes = values.map((value, index) => ({ id: String(index), label: String(value), x: 10 + index * 16, y: 50, status: index === 0 ? 'active' as const : 'default' as const }));
      const links = listNodes.slice(1).map((node, index) => ({ from: listNodes[index].id, to: node.id }));
      return listNodes.map((_, index) => frame(topic.kind, index === 0 ? 'Slow advances one node; fast advances two.' : `Advance slow to node ${index} and fast by two.`, {
        nodes: listNodes.map((node, n) => ({ ...node, status: n === index ? 'active' : n < index ? 'visited' : 'default' })),
        edges: links, pointers: { slow: index, fast: Math.min(index * 2, listNodes.length - 1), prev: Math.max(0, index - 1), curr: index },
      }, index, 0, index * 2 + 1));
    }
    const order: number[] = [];
    if (topic.kind === 'graph') {
      const adjacency = nodes.map(() => [] as number[]);
      for (const edge of edges) {
        const from = Number(edge.from);
        const to = Number(edge.to);
        adjacency[from].push(to);
        adjacency[to].push(from);
      }
      const visited = new Set<number>();
      const queue = [0];
      while (queue.length > 0) {
        const current = queue.shift()!;
        if (visited.has(current)) continue;
        visited.add(current);
        order.push(current);
        for (const neighbor of adjacency[current]) if (!visited.has(neighbor)) queue.push(neighbor);
      }
      nodes.forEach((_, index) => { if (!visited.has(index)) order.push(index); });
    } else {
      order.push(...nodes.map((_, index) => index));
    }
    return order.map((nodeIndex, index) => frame(topic.kind, `${topic.kind === 'trie' ? `Follow the '${labels[nodeIndex]}' prefix edge.` : `Visit node ${labels[nodeIndex]}${topic.kind === 'graph' ? ' and enqueue its unvisited neighbors.' : ' and continue to its children.'}`}`, {
      nodes: nodes.map((node, n) => ({ ...node, status: n === nodeIndex ? 'active' : order.slice(0, index).includes(n) ? 'visited' : 'frontier' })),
      edges: edges.map((edge) => ({ ...edge, status: edge.from === String(nodeIndex) || edge.to === String(nodeIndex) ? 'active' as const : 'default' as const })),
      pointers: { i: nodeIndex },
    }, index, 0, index + 1));
  }

  const values = readNumberArray(input, [7, 3, 8, 2, 5, 1]);
  if (topic.kind === 'stack' || topic.kind === 'queue') {
    if (topic.kind === 'queue') {
      return values.map((value, index) => frame(topic.kind, `Dequeue ${value} from the front of the FIFO queue.`, {
        values: values.slice(index),
        highlights: [0],
        pointers: { front: 0, rear: Math.max(0, values.length - index - 1) },
      }, 0, 0, index + 1));
    }
    const pushes = values.map((value, index) => frame(topic.kind, `Push ${value} onto the top of the stack.`, {
      values: values.slice(0, index + 1),
      highlights: [index],
      pointers: { top: index },
    }, 0, 0, index + 1));
    const pops = values.slice().reverse().map((value, index) => {
      const remaining = values.slice(0, values.length - index - 1);
      return frame(topic.kind, `Pop ${value} from the top of the stack.`, {
        values: remaining,
        highlights: remaining.length ? [remaining.length - 1] : [],
        pointers: remaining.length ? { top: remaining.length - 1 } : {},
      }, 0, 0, values.length + index + 1);
    });
    return [...pushes, ...pops];
  }
  const target = Number(input['target'] ?? 23);
  const frames: TraceFrame[] = [];
  let comparisons = 0;
  let swaps = 0;
  if (topic.id === 'binary-search') {
    let left = 0;
    let right = values.length - 1;
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      comparisons++;
      frames.push(frame(topic.kind, `${values[mid]} ${values[mid] === target ? 'is the target.' : values[mid] < target ? 'is below the target; discard the left half.' : 'is above the target; discard the right half.'}`, {
        values: [...values], highlights: [mid], pointers: { L: left, R: right, mid },
      }, comparisons, swaps, comparisons));
      if (values[mid] === target) break;
      if (values[mid] < target) left = mid + 1; else right = mid - 1;
    }
    return frames;
  }
  if (topic.id === 'two-sum') {
    let left = 0;
    let right = values.length - 1;
    while (left < right) {
      const sum = values[left] + values[right];
      comparisons++;
      frames.push(frame(topic.kind, `Pair sum ${sum} ${sum === target ? 'reaches the target.' : sum < target ? 'is too small; move L right.' : 'is too large; move R left.'}`, {
        values, highlights: [left, right], pointers: { L: left, R: right },
      }, comparisons, 0, comparisons));
      if (sum === target) break;
      if (sum < target) left++; else right--;
    }
    return frames;
  }
  if (topic.id === 'sliding-window' || topic.runnerKey === 'sliding-window') {
    const width = Math.max(1, Math.min(values.length, Number(input['window'] ?? 3)));
    let sum = values.slice(0, width).reduce((total, value) => total + value, 0);
    let best = sum;
    for (let left = 0; left <= values.length - width; left++) {
      if (left > 0) sum += values[left + width - 1] - values[left - 1];
      best = Math.max(best, sum);
      frames.push(frame(topic.kind, `Window [${left}, ${left + width - 1}] has sum ${sum}; best so far is ${best}.`, {
        values, highlights: Array.from({ length: width }, (_, offset) => left + offset),
        pointers: { L: left, R: left + width - 1 },
      }, left, 0, left + width));
    }
    return frames;
  }
  const working = [...values];
  if (topic.id !== 'bubble-sort' && topic.runnerKey !== 'bubble-sort') {
    return values.map((value, index) => frame(topic.kind, `${topic.title}: inspect ${value} at index ${index}.`, {
      values, highlights: [index], pointers: { i: index },
    }, index + 1, 0, index + 1));
  }
  for (let pass = 0; pass < working.length; pass++) {
    let changed = false;
    for (let index = 0; index < working.length - pass - 1; index++) {
      comparisons++;
      const shouldSwap = working[index] > working[index + 1];
      if (shouldSwap) {
        [working[index], working[index + 1]] = [working[index + 1], working[index]];
        swaps++;
        changed = true;
      }
      frames.push(frame(topic.kind, `Compare neighbors at ${index} and ${index + 1}${shouldSwap ? '; swap them.' : '; keep their order.'}`, {
        values: [...working], highlights: [index, index + 1], pointers: { i: index, j: index + 1 },
      }, comparisons, swaps, comparisons + swaps));
    }
    if (!changed) break;
  }
  return frames;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeExternalSteps(steps: unknown, kind: VisualizerStateKind): TraceFrame[] {
  if (!Array.isArray(steps)) return [];
  return steps.flatMap((step): TraceFrame[] => {
    if (!isRecord(step)) return [];
    const rawState = step['state'];
    const sourceState = isRecord(rawState) ? rawState : {};
    const rawValues = Array.isArray(sourceState['values']) ? sourceState['values'] : rawState;
    const values = Array.isArray(rawValues) ? rawValues.filter((value): value is number => typeof value === 'number') : [];
    const rawMatrix = Array.isArray(sourceState['matrix']) ? sourceState['matrix'] : rawState;
    const matrix = Array.isArray(rawMatrix)
      ? rawMatrix.filter((row): row is number[] => Array.isArray(row) && row.every((value) => typeof value === 'number'))
      : [];
    const rawHighlights = sourceState['highlights'] ?? step['highlights'];
    const rawPointers = sourceState['pointers'] ?? step['pointers'];
    const metricsSource = isRecord(step['metrics']) ? step['metrics'] : {};
    const numeric = (value: unknown): number => typeof value === 'number' ? value : 0;
    const state: VisualizerState = {
      ...EMPTY_STATE(kind),
      ...sourceState,
      kind,
      values,
      matrix,
      highlights: Array.isArray(rawHighlights) ? rawHighlights.filter((value): value is number => typeof value === 'number') : [],
      pointers: isRecord(rawPointers) ? Object.fromEntries(Object.entries(rawPointers).flatMap(([name, value]): [string, number | number[]][] =>
        typeof value === 'number' ? [[name, value]] :
          Array.isArray(value) && value.every((position) => typeof position === 'number') ? [[name, value]] : [],
      )) : {},
      nodes: Array.isArray(sourceState['nodes']) ? sourceState['nodes'] as VisualizerState['nodes'] : [],
      edges: Array.isArray(sourceState['edges']) ? sourceState['edges'] as VisualizerState['edges'] : [],
      dependencies: Array.isArray(sourceState['dependencies']) ? sourceState['dependencies'].filter((value): value is string => typeof value === 'string') : [],
    };
    return [{
      state,
      note: typeof step['note'] === 'string' && step['note'].length > 0 ? step['note'] : `Advance through ${String(step['kind'] ?? 'the next trace state')}.`,
      metrics: {
        comparisons: numeric(metricsSource['comparisons']),
        swaps: numeric(metricsSource['swaps']),
        ops: numeric(metricsSource['ops']),
      },
    }];
  });
}

function pointerPosition(pointers: VisualizerState['pointers'], names: string[]): number | undefined {
  for (const name of names) {
    const position = pointers[name];
    if (typeof position === 'number') return position;
    if (Array.isArray(position) && position.length > 0) return position[0];
  }
  return undefined;
}

function addVisualLayout(steps: TraceFrame[], topic: DsaTopic, input: Record<string, unknown>): TraceFrame[] {
  if (!['linked-list', 'tree', 'graph', 'trie', 'dp-table'].includes(topic.kind)) return steps;
  const localSteps = createLocalTrace(topic, input);
  const defaultState = localSteps[0]?.state ?? EMPTY_STATE(topic.kind);
  return steps.map((step, index) => {
    const fallbackState = localSteps[Math.min(index, localSteps.length - 1)]?.state ?? defaultState;
    if (topic.kind === 'dp-table') {
      const matrix = step.state.matrix.length > 0 ? step.state.matrix : step.state.values.length > 0 ? [step.state.values] : fallbackState.matrix;
      const column = pointerPosition(step.state.pointers, ['i', 'j']) ?? step.state.highlights[0] ?? Math.min(index, Math.max(0, (matrix[0]?.length ?? 1) - 1));
      return {
        ...step,
        note: step.note || localSteps[index]?.note || 'Fill the next dynamic programming state.',
        state: { ...step.state, matrix, activeCell: [0, column] },
      };
    }
    if (topic.kind === 'linked-list') {
      const current = pointerPosition(step.state.pointers, ['curr', 'slow', 'i']) ?? step.state.highlights[0] ?? index;
      const nodes = defaultState.nodes.map((node, nodeIndex) => ({
        ...node,
        status: nodeIndex === current ? 'active' as const : nodeIndex < current ? 'visited' as const : 'default' as const,
      }));
      return { ...step, note: step.note || localSteps[index]?.note || 'Advance the linked-list pointers.', state: { ...step.state, nodes, edges: defaultState.edges } };
    }
    const active = pointerPosition(step.state.pointers, ['node', 'curr', 'i']) ?? step.state.highlights[0] ?? index % Math.max(1, defaultState.nodes.length);
    const nodes = defaultState.nodes.map((node, nodeIndex) => ({
      ...node,
      status: nodeIndex === active ? 'active' as const : nodeIndex < index ? 'visited' as const : 'frontier' as const,
    }));
    const edges = defaultState.edges.map((edge) => ({ ...edge, status: edge.to === String(active) ? 'active' as const : 'default' as const }));
    return {
      ...step,
      note: step.note || localSteps[index]?.note || `Visit node ${nodes[active]?.label ?? active}.`,
      state: { ...step.state, nodes, edges },
    };
  });
}

export async function runTopicWithFallback(topic: DsaTopic, input: Record<string, unknown>): Promise<{ steps: TraceFrame[]; source: 'package' | 'local' }> {
  try {
    const [a2z, patterns, visualizer] = await Promise.all([
      import('@raj-rathod/dsa-methods/a2z'),
      import('@raj-rathod/dsa-methods/patterns').catch(() => undefined),
      import('@raj-rathod/dsa-methods/visualizer').catch(() => undefined),
    ]);
    void patterns;
    const runner = (a2z as unknown as Record<string, unknown>)['runA2ZProblem'];
    const catalog = (a2z as unknown as Record<string, unknown>)['A2Z_CATALOG'];
    const hasTopic = !Array.isArray(catalog) || catalog.some((entry) => isRecord(entry) && (entry['id'] === topic.runnerKey || entry['key'] === topic.runnerKey || entry['runnerKey'] === topic.runnerKey));
    if (typeof runner === 'function' && hasTopic) {
      const result: unknown = (runner as (key: string, input: Record<string, unknown>) => unknown)(topic.runnerKey, input);
      if (isRecord(result)) {
        const normalize = (visualizer as unknown as Record<string, unknown> | undefined)?.['normalizeSteps'];
        const rawSteps = Array.isArray(result['steps']) ? result['steps'] : [];
        const steps = typeof normalize === 'function' ? (normalize as (value: unknown) => unknown)(result) : rawSteps;
        const normalized = normalizeExternalSteps(steps, topic.kind);
        const expectedNodes = topic.kind === 'trie'
          ? String(input['word'] ?? topic.sample['word'] ?? '').length
          : ['tree', 'graph', 'linked-list'].includes(topic.kind)
            ? readNumberArray(input, readNumberArray(topic.sample, [])).length
            : 0;
        if (expectedNodes > 0 && ['tree', 'graph', 'trie'].includes(topic.kind) && normalized.length < expectedNodes) {
          return { steps: createLocalTrace(topic, input), source: 'local' };
        }
        const renderable = addVisualLayout(normalized, topic, input);
        if (renderable.length > 0) return { steps: renderable, source: 'package' };
      }
    }
  } catch {
    // The package may not yet publish a runner or trace utility for every catalog entry.
  }
  return { steps: createLocalTrace(topic, input), source: 'local' };
}
