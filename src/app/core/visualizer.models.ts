export type VisualizerStateKind = 'array' | 'matrix' | 'linked-list' | 'tree' | 'graph' | 'dp-table' | 'trie' | 'stack' | 'queue';

export interface VisualNode {
  id: string;
  label: string;
  x: number;
  y: number;
  status?: 'active' | 'visited' | 'frontier' | 'found' | 'backtrack' | 'default';
}

export interface VisualEdge {
  from: string;
  to: string;
  status?: 'active' | 'relaxed' | 'default';
}

export interface VisualizerState {
  kind: VisualizerStateKind;
  values: number[];
  matrix: number[][];
  highlights: number[];
  pointers: Record<string, number | number[]>;
  nodes: VisualNode[];
  edges: VisualEdge[];
  activeCell?: [number, number];
  dependencies: string[];
}

export interface TraceMetrics {
  comparisons: number;
  swaps: number;
  ops: number;
}

export interface TraceFrame {
  state: VisualizerState;
  note: string;
  metrics: TraceMetrics;
}

export interface DsaTopic {
  id: string;
  title: string;
  chapter: string;
  kind: VisualizerStateKind;
  pattern: string;
  patternIcon: string;
  runnerKey: string;
  time: string;
  space: string;
  summary: string;
  sample: Record<string, unknown>;
  learningSections?: LearningSection[];
}

export interface LearningSection {
  title: string;
  html: string;
}

export const EMPTY_STATE = (kind: VisualizerStateKind): VisualizerState => ({
  kind,
  values: [],
  matrix: [],
  highlights: [],
  pointers: {},
  nodes: [],
  edges: [],
  dependencies: [],
});
