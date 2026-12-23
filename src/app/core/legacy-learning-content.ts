import {
  arrayData,
} from './data-structures/linear/array/array-meta-data';
import { linkedListMetaData } from './data-structures/linear/linked-list/linked-list-meta-data';
import { queueMetaData } from './data-structures/linear/queue/queue-meta-data';
import { stackMetaData } from './data-structures/linear/stack/stack-meta-data';
import { graphMetaData } from './data-structures/non-linear/graph/graph-meta-data';
import { treeMetaData } from './data-structures/non-linear/tree/tree-meta-data';
import { trieMetaData } from './data-structures/non-linear/trie/trie-meta-data';
import {
  bucketSortMetaData,
  countingSortMetaData,
  insertionSortMetaData,
  mergeSortMetaData,
  quickSortMetaData,
  radixSortMetaData,
  selectionSortMetaData,
  shellSortMetaData,
  sortingMetaData,
} from './algorithms/sorting-meta-data';
import { LearningSection } from './visualizer.models';

const TITLES: Record<string, string> = {
  defination: 'Definition',
  properties: 'Properties',
  operations: 'Operations',
  applications: 'Applications',
  advantage: 'Advantages',
  disadvantage: 'Disadvantages',
  type: 'Types',
  terminologies: 'Terminology',
  algorithms: 'Related algorithms',
  workingProcedure: 'Working procedure',
  other: 'Performance',
  memoryRepresentation: 'Memory representation',
  flowChart: 'Flowchart',
  explainImage: 'Illustration',
  example: 'Example',
};

function sections(content: object): LearningSection[] {
  return Object.entries(TITLES).flatMap(([key, title]) => {
    const html = Reflect.get(content, key);
    return typeof html === 'string' && html.length > 0 ? [{ title, html }] : [];
  });
}

const STRUCTURE_CONTENT: Record<string, LearningSection[]> = {
  array: sections(arrayData),
  stack: sections(stackMetaData),
  queue: sections(queueMetaData),
  linked: sections(linkedListMetaData),
  tree: sections(treeMetaData),
  graph: sections(graphMetaData),
  trie: sections(trieMetaData),
};

const SORT_CONTENT: Record<string, LearningSection[]> = {
  'bubble-sort': sections(sortingMetaData),
  'selection-sort': sections(selectionSortMetaData),
  'insertion-sort': sections(insertionSortMetaData),
  'merge-sort': sections(mergeSortMetaData),
  'quick-sort': sections(quickSortMetaData),
  'counting-sort': sections(countingSortMetaData),
  'radix-sort': sections(radixSortMetaData),
  'bucket-sort': sections(bucketSortMetaData),
  'shell-sort': sections(shellSortMetaData),
};

export function originalLearningSections(runnerKey: string, kind: string): LearningSection[] {
  if (SORT_CONTENT[runnerKey]) return SORT_CONTENT[runnerKey];
  const structureByRunner: Record<string, LearningSection[]> = {
    'legacy-array': STRUCTURE_CONTENT['array'],
    'legacy-stack': STRUCTURE_CONTENT['stack'],
    'legacy-queue': STRUCTURE_CONTENT['queue'],
    'legacy-linked-list': STRUCTURE_CONTENT['linked'],
    'legacy-tree': STRUCTURE_CONTENT['tree'],
    'legacy-graph': STRUCTURE_CONTENT['graph'],
    'legacy-trie': STRUCTURE_CONTENT['trie'],
  };
  if (structureByRunner[runnerKey]) return structureByRunner[runnerKey];
  if (kind === 'linked-list' && runnerKey === 'linked-list-cycle') return STRUCTURE_CONTENT['linked'];
  if (kind === 'tree' && runnerKey === 'tree-traversal') return STRUCTURE_CONTENT['tree'];
  if (kind === 'graph' && ['graph-bfs', 'dijkstra', 'bellman-ford'].includes(runnerKey)) return STRUCTURE_CONTENT['graph'];
  if (kind === 'trie' && runnerKey === 'trie') return STRUCTURE_CONTENT['trie'];
  return [];
}
