import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, JsonPipe, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DsaPlaybackService } from '../core/dsa-playback.service';
import { TraceFrame } from '../core/visualizer.models';
import { PlaybackDockComponent } from '../shared/playback-dock.component';
import { StageRendererComponent } from '../shared/stage-renderer.component';

@Component({
  selector: 'app-studio-page',
  standalone: true,
  imports: [DecimalPipe, FormsModule, JsonPipe, NgOptimizedImage, RouterLink, PlaybackDockComponent, StageRendererComponent],
  template: `
    <div class="studio-shell" [class.sidebar-hidden]="!sidebarOpen()">
      <aside class="explorer">
        <div class="explorer-head"><div><span class="eyebrow">THE LEARNING MAP</span><h1>Explore</h1></div><button class="icon-button collapse-button" (click)="sidebarOpen.set(false)" aria-label="Collapse explorer">‹</button></div>
        <label class="search-box"><span>⌕</span><input type="search" placeholder="Search topics…" [ngModel]="query()" (ngModelChange)="query.set($event)"><kbd>/</kbd></label>
        <div class="filter-row">
          <select aria-label="Filter by chapter" [ngModel]="chapterFilter()" (ngModelChange)="chapterFilter.set($event)"><option value="All chapters">All chapters</option>@for (chapter of chapters; track chapter) { <option [value]="chapter">{{ chapter }}</option> }</select>
          <select aria-label="Filter by pattern" [ngModel]="patternFilter()" (ngModelChange)="patternFilter.set($event)"><option value="All patterns">All patterns</option>@for (pattern of patterns(); track pattern) { <option [value]="pattern">{{ pattern }}</option> }</select>
        </div>
        <div class="topic-list">
          @for (topic of filteredTopics(); track topic.id) {
            <button class="topic-item" [class.selected]="playback.activeTopic().id === topic.id" (click)="selectTopic(topic.id)">
              <img [ngSrc]="'assets/patterns/' + topic.patternIcon + '.svg'" width="30" height="30" [alt]="topic.pattern + ' icon'">
              <span class="topic-copy"><b>{{ topic.title }}</b><small>{{ topic.chapter }} <i>·</i> {{ topic.pattern }}</small></span>
              <span class="topic-chevron">›</span>
            </button>
          } @empty { <div class="no-results">No topics match these filters.</div> }
        </div>
        <div class="explorer-foot"><span class="mono">{{ filteredTopics().length | number:'2.0' }} / {{ topics().length | number:'2.0' }} TOPICS</span><span>Saved locally</span></div>
      </aside>
      <section class="workspace">
        <button class="show-sidebar" [class.sidebar-open]="sidebarOpen()" (click)="sidebarOpen.update((open) => !open)">{{ sidebarOpen() ? '× Close explorer' : '☰ Explore' }}</button>
        <div class="workspace-head">
          <div class="crumb"><a routerLink="/">Overview</a><span>/</span><span>{{ playback.activeTopic().chapter }}</span></div>
          <div class="workspace-heading"><div><h2>{{ playback.activeTopic().title }}</h2><p>{{ playback.activeTopic().summary }}</p><a class="definition-link" [routerLink]="['/learn', playback.activeTopic().id]">Read the detailed topic guide <span>↗</span></a></div><span class="source-pill" [class.package]="playback.source() === 'package'"><i></i>{{ playback.source() === 'package' ? 'DSA METHODS' : 'LOCAL TRACE' }}</span></div>
          <div class="tag-row"><span class="pattern-tag"><img [ngSrc]="'assets/patterns/' + playback.activeTopic().patternIcon + '.svg'" width="19" height="19" alt="">{{ playback.activeTopic().pattern }}</span><span class="complexity-tag mono">TIME {{ playback.activeTopic().time }}</span><span class="complexity-tag mono">SPACE {{ playback.activeTopic().space }}</span></div>
        </div>
        <div class="workspace-grid">
          <div class="stage-column">
            <app-stage-renderer [frame]="playback.current()" [index]="playback.index()" [total]="playback.steps().length" />
            <app-playback-dock />
            <section class="metrics-row">
              <div class="metric"><span>COMPARISONS</span><b class="mono">{{ metric('comparisons') | number:'2.0' }}</b></div>
              <div class="metric"><span>SWAPS</span><b class="mono">{{ metric('swaps') | number:'2.0' }}</b></div>
              <div class="metric"><span>OPERATIONS</span><b class="mono">{{ metric('ops') | number:'2.0' }}</b></div>
              <div class="metric step-metric"><span>TRACE STEP</span><b class="mono">{{ playback.index() + 1 | number:'2.0' }} <i>/ {{ playback.steps().length | number:'2.0' }}</i></b></div>
            </section>
          </div>
          <aside class="context-panel">
            <div class="panel-title"><span>CONTEXT</span><span class="panel-dot"></span></div>
            <section class="context-block">
              <div class="block-heading"><span class="block-icon cyan">◎</span><h3>Pattern mental model</h3></div>
              <p>{{ playback.activeTopic().summary }}</p>
              <a class="reference-link" [routerLink]="['/learn', playback.activeTopic().id]">Read the full topic definition <span>↗</span></a>
            </section>
            <section class="context-block original-guide">
              <button class="inspector-toggle" (click)="learningOpen.set(!learningOpen())">
                <span class="block-heading"><span class="block-icon cyan">Aa</span><b>Original learning guide</b></span>
                <span>{{ learningOpen() ? '−' : '+' }}</span>
              </button>
              @if (learningOpen()) {
                @for (section of playback.activeTopic().learningSections ?? []; track section.title) {
                  <details class="legacy-section">
                    <summary>{{ section.title }}</summary>
                    <div class="legacy-content" [innerHTML]="section.html"></div>
                  </details>
                } @empty {
                  <p class="legacy-empty">No legacy article is attached to this topic yet.</p>
                }
              }
            </section>
            <section class="context-block input-block">
              <div class="block-heading"><span class="block-icon violet">⌘</span><h3>Custom input</h3></div>
              <select class="preset-select" [ngModel]="preset()" (ngModelChange)="loadPreset($event)" aria-label="Choose input preset">
                <option value="sample">Sample input</option><option value="sorted">Sorted array</option><option value="reverse">Reverse order</option><option value="custom">Custom JSON / CSV</option>
              </select>
              <textarea rows="4" [ngModel]="inputText()" (ngModelChange)="inputText.set($event)" aria-label="Custom JSON or CSV input"></textarea>
              @if (inputError()) { <div class="input-error">{{ inputError() }}</div> }
              <button class="run-button" (click)="runCustomInput()">Run this input <span>→</span></button>
              <small class="input-hint">JSON object or comma-separated numbers</small>
            </section>
            <section class="context-block inspector-block">
              <button class="inspector-toggle" (click)="inspectorOpen.set(!inspectorOpen())"><span class="block-heading"><span class="block-icon amber">&#123; &#125;</span><b>Trace inspector</b></span><span>{{ inspectorOpen() ? '−' : '+' }}</span></button>
              @if (inspectorOpen()) {
                <div class="inspector-body">
                  @if (playback.current(); as current) {
                    <pre><span class="json-key">note</span>: {{ current.note }}<br><span class="json-key">metrics</span>: {{ current.metrics | json }}<br><span class="json-key">state</span>: {{ current.state | json }}</pre>
                  } @else { <p>No trace data yet.</p> }
                </div>
              }
            </section>
            <div class="keyboard-tip"><span>⌨</span><p><b>Keyboard controls</b><br><kbd>Space</kbd> play · <kbd>←</kbd><kbd>→</kbd> step</p></div>
          </aside>
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host { display:block; }
    .studio-shell { min-height:calc(100vh - 70px); display:grid; grid-template-columns:256px minmax(0,1fr); max-width:1660px; margin:0 auto; }
    .studio-shell.sidebar-hidden { grid-template-columns:1fr; }.studio-shell.sidebar-hidden .explorer { display:none; }
    .explorer { position:sticky; top:70px; align-self:start; display:flex; flex-direction:column; width:100%; height:calc(100vh - 70px); min-height:0; padding:22px 15px 15px; overflow:hidden; border-right:1px solid var(--line); background:var(--surface-soft); }
    .explorer-head { display:flex; justify-content:space-between; align-items:center; padding:0 5px 19px; }.explorer-head .eyebrow { font-size:8px; }.explorer-head h1 { margin:7px 0 0; font-size:18px; letter-spacing:-.04em; }.collapse-button { width:27px; height:27px; font-size:21px; }
    .search-box { height:36px; padding:0 9px; display:flex; align-items:center; gap:8px; border:1px solid var(--line); border-radius:7px; background:var(--surface); color:var(--quiet); }.search-box > span { font-size:19px; }.search-box input { flex:1; min-width:0; color:var(--text); background:transparent; border:0; outline:0; font-size:10px; }.search-box input::placeholder { color:var(--quiet); }.search-box kbd { border:1px solid var(--line); border-radius:3px; padding:1px 4px; font:9px var(--mono); }
    .filter-row { display:grid; grid-template-columns:1fr 1fr; gap:6px; margin:9px 0 12px; }.filter-row select,.preset-select { width:100%; min-width:0; padding:7px 5px; border:1px solid var(--line); border-radius:6px; background:var(--surface); color:var(--muted); font-size:9px; }
    .topic-list { display:flex; flex:1; min-height:0; flex-direction:column; gap:3px; overflow-x:hidden; overflow-y:auto; overscroll-behavior:contain; scrollbar-gutter:stable; }.topic-item { width:100%; min-height:50px; padding:7px; display:flex; align-items:center; gap:9px; border:1px solid transparent; border-radius:7px; background:transparent; text-align:left; cursor:pointer; transition:background .16s,border-color .16s; }.topic-item:hover { background:var(--surface); }.topic-item.selected { border-color:color-mix(in srgb,var(--cyan) 25%,var(--line)); background:color-mix(in srgb,var(--cyan) 7%,var(--surface)); }.topic-item img { flex:0 0 auto; }.topic-copy { display:flex; min-width:0; flex:1; flex-direction:column; gap:4px; }.topic-copy b { overflow:hidden; color:var(--text); font-size:10px; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }.topic-copy small { overflow:hidden; color:var(--quiet); font-size:8px; text-overflow:ellipsis; white-space:nowrap; }.topic-copy i { font-style:normal; color:var(--quiet); }.topic-chevron { color:var(--quiet); font-size:17px; }.no-results { padding:20px 8px; color:var(--muted); font-size:10px; }.explorer-foot { flex:0 0 auto; display:flex; justify-content:space-between; padding-top:12px; border-top:1px solid var(--line); color:var(--quiet); font-size:8px; }.explorer-foot .mono { letter-spacing:.05em; }
    .workspace { min-width:0; padding:25px clamp(20px,3.4vw,50px) 40px; }.show-sidebar { display:inline-block; border:1px solid var(--line); background:var(--surface); border-radius:6px; color:var(--muted); padding:7px 10px; margin-bottom:16px; font-size:10px; cursor:pointer; }.show-sidebar.sidebar-open { display:none; }.crumb { display:flex; gap:9px; color:var(--quiet); font-size:9px; }.crumb a { color:var(--muted); text-decoration:none; }.workspace-heading { display:flex; align-items:center; justify-content:space-between; gap:18px; margin-top:15px; }.workspace-heading h2 { margin:0; font-size:25px; letter-spacing:-.05em; }.workspace-heading p { max-width:590px; margin:7px 0 0; color:var(--muted); font-size:10px; line-height:1.6; }.definition-link { display:inline-block; margin-top:8px; color:var(--cyan); text-decoration:none; font-size:9px; }.definition-link span { padding-left:4px; }.definition-link:hover { text-decoration:underline; }.source-pill { flex:0 0 auto; display:flex; align-items:center; gap:6px; padding:6px 8px; border:1px solid var(--line); border-radius:99px; color:var(--muted); font:8px var(--mono); letter-spacing:.04em; }.source-pill i { width:5px; height:5px; border-radius:50%; background:var(--amber); }.source-pill.package i { background:var(--green); }.tag-row { display:flex; align-items:center; gap:8px; margin:14px 0 20px; }.pattern-tag,.complexity-tag { min-height:25px; padding:3px 8px; display:inline-flex; align-items:center; gap:5px; border:1px solid var(--line); border-radius:6px; color:var(--muted); background:var(--surface); font-size:9px; }.pattern-tag img { object-fit:contain; }.complexity-tag { color:var(--quiet); font-size:8px; }
    .workspace-grid { display:grid; grid-template-columns:minmax(0,1fr) 264px; gap:15px; align-items:start; }.stage-column { min-width:0; display:flex; flex-direction:column; gap:12px; }.context-panel { border:1px solid var(--line); background:var(--surface); border-radius:11px; overflow:hidden; }.panel-title { padding:14px 14px 12px; display:flex; justify-content:space-between; color:var(--muted); border-bottom:1px solid var(--line-soft); font:9px var(--mono); letter-spacing:.12em; }.panel-dot { width:6px; height:6px; border-radius:50%; background:var(--cyan); }.context-block { padding:15px 14px; border-bottom:1px solid var(--line-soft); }.block-heading { display:flex; align-items:center; gap:8px; }.block-icon { width:23px; height:23px; display:grid; place-items:center; border-radius:6px; background:var(--surface-raised); font:11px var(--mono); }.block-icon.cyan { color:var(--cyan); }.block-icon.violet { color:var(--violet); }.block-icon.amber { color:var(--amber); }.block-heading h3,.block-heading b { margin:0; color:var(--text); font-size:10px; font-weight:600; }.context-block > p { margin:11px 0 12px; color:var(--muted); font-size:9px; line-height:1.75; }.reference-link { color:var(--cyan); text-decoration:none; font-size:9px; }.reference-link span { margin-left:4px; }.preset-select { padding:8px; margin:12px 0 8px; font-size:9px; }.input-block textarea { width:100%; padding:9px; resize:vertical; border:1px solid var(--line); border-radius:6px; background:var(--surface-soft); color:var(--text); font:9px/1.6 var(--mono); }.input-error { margin-top:5px; color:var(--red); font-size:9px; }.run-button { width:100%; min-height:31px; margin-top:8px; border:1px solid color-mix(in srgb,var(--cyan) 30%,var(--line)); border-radius:6px; color:var(--cyan); background:color-mix(in srgb,var(--cyan) 8%,var(--surface)); font-size:9px; cursor:pointer; }.run-button span { float:right; }.input-hint { display:block; margin-top:7px; color:var(--quiet); font-size:8px; }.inspector-block { border-bottom:0; }.inspector-toggle { width:100%; display:flex; justify-content:space-between; align-items:center; padding:0; background:transparent; border:0; cursor:pointer; color:var(--muted); }.inspector-toggle > span:last-child { font-size:15px; }.inspector-body { max-height:220px; overflow:auto; margin-top:12px; padding:9px; border-radius:6px; background:var(--surface-soft); }.inspector-body pre { margin:0; white-space:pre-wrap; word-break:break-word; color:var(--muted); font:8px/1.7 var(--mono); }.json-key { color:var(--violet); }.inspector-body p { color:var(--muted); font-size:9px; }.keyboard-tip { padding:12px 14px; border-top:1px solid var(--line-soft); display:flex; gap:8px; color:var(--quiet); }.keyboard-tip > span { font-size:14px; }.keyboard-tip p { margin:0; font-size:8px; line-height:1.8; }.keyboard-tip b { color:var(--muted); font-weight:500; }.keyboard-tip kbd { padding:1px 3px; border:1px solid var(--line); border-radius:3px; font:8px var(--mono); }
    .legacy-section { margin-top:9px; border:1px solid var(--line-soft); border-radius:6px; background:var(--surface-soft); }.legacy-section summary { padding:9px; color:var(--muted); cursor:pointer; font-size:9px; }.legacy-content { max-height:220px; overflow:auto; padding:0 9px 9px; color:var(--muted); font-size:9px; line-height:1.65; }.legacy-content h4 { color:var(--text); font-size:10px; }.legacy-content p { margin:0; }.legacy-content ul { padding-left:18px; }.legacy-content li { margin:5px 0; }.legacy-content img { max-width:100%; height:auto; border-radius:5px; }.legacy-empty { margin:12px 0 0; color:var(--quiet); font-size:9px; }
    .metrics-row { display:grid; grid-template-columns:repeat(4,1fr); gap:7px; }.metric { min-height:58px; display:flex; flex-direction:column; justify-content:center; gap:7px; padding:9px 10px; border:1px solid var(--line); border-radius:8px; background:var(--surface); }.metric > span { color:var(--quiet); font:8px var(--mono); letter-spacing:.06em; }.metric b { color:var(--cyan); font-size:12px; font-weight:400; }.metric:nth-child(2) b { color:var(--amber); }.metric:nth-child(3) b { color:var(--violet); }.metric b i { color:var(--quiet); font-size:9px; font-style:normal; }
    @media(max-width:1100px) { .workspace-grid { grid-template-columns:minmax(0,1fr) 235px; }.studio-shell { grid-template-columns:230px minmax(0,1fr); }.explorer { padding-left:10px; padding-right:10px; } }
    @media(max-width:850px) { .studio-shell { display:block; position:relative; }.explorer { position:absolute; z-index:10; top:0; bottom:auto; left:0; width:min(280px,85vw); height:calc(100vh - 70px); min-height:0; box-shadow:16px 0 45px #0005; }.sidebar-hidden .explorer { display:none; }.workspace-grid { grid-template-columns:minmax(0,1fr) 250px; }.workspace { padding:20px; }.show-sidebar,.show-sidebar.sidebar-open { display:inline-block; } }
    @media(max-width:660px) { .workspace-grid { grid-template-columns:1fr; }.context-panel { order:2; }.workspace { padding:17px 14px 30px; }.workspace-heading { align-items:flex-start; }.workspace-heading h2 { font-size:21px; }.workspace-heading p { font-size:9px; }.source-pill { font-size:7px; }.tag-row { flex-wrap:wrap; }.metrics-row { grid-template-columns:repeat(2,1fr); }.stage-column { gap:9px; } }
    .search-box input,.workspace-heading p,.context-block > p,.legacy-content,.input-block textarea { font-size:14px; line-height:1.7; }
    .topic-copy b,.block-heading h3,.block-heading b { font-size:13px; }
    .topic-copy small,.filter-row select,.preset-select,.reference-link,.definition-link,.run-button { font-size:12px; }
    .panel-title,.metric > span,.keyboard-tip p,.input-hint,.legacy-section summary,.inspector-body p { font-size:11px; }
    .pattern-tag,.complexity-tag { font-size:11px; }
    .inspector-body pre { font-size:11px; }
    .workspace-heading h2 { font-size:28px; }
    .legacy-content h4 { font-size:14px; }
    .metric b { font-size:14px; }
    @media(max-width:660px) { .workspace-heading h2 { font-size:24px; }.workspace-heading p { font-size:14px; }.source-pill { font-size:9px; } }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioPageComponent {
  readonly playback = inject(DsaPlaybackService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly topics = this.playback.topics;
  readonly chapters = this.playback.chapters;
  readonly patterns = this.playback.patterns;
  readonly sidebarOpen = signal(true);
  private readonly routeTopicId = signal<string | null>(null);
  private lastRouteKey: string | null = null;
  readonly query = signal('');
  readonly chapterFilter = signal('All chapters');
  readonly patternFilter = signal('All patterns');
  readonly inputText = signal('');
  readonly inputError = signal('');
  readonly preset = signal('sample');
  readonly inspectorOpen = signal(false);
  readonly learningOpen = signal(false);

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => this.routeTopicId.set(params.get('topic')));
    effect(() => {
      const id = this.routeTopicId();
      const selected = this.topics().find((topic) => topic.id === id) ?? (!id ? this.topics()[0] : undefined);
      if (!selected || id === this.lastRouteKey) return;
      this.lastRouteKey = id;
      void this.playback.loadTopic(selected);
      this.inputText.set(JSON.stringify(selected.sample, null, 2));
    });
  }

  filteredTopics() {
    const query = this.query().trim().toLowerCase();
    return this.topics().filter((topic) =>
      (this.chapterFilter() === 'All chapters' || topic.chapter === this.chapterFilter()) &&
      (this.patternFilter() === 'All patterns' || topic.pattern === this.patternFilter()) &&
      (!query || `${topic.title} ${topic.chapter} ${topic.pattern}`.toLowerCase().includes(query)),
    );
  }

  selectTopic(id: string): void {
    const topic = this.topics().find((item) => item.id === id);
    if (!topic) return;
    void this.router.navigate(['/studio', topic.id]);
    void this.playback.loadTopic(topic);
    this.inputText.set(JSON.stringify(topic.sample, null, 2));
    this.preset.set('sample');
    this.inputError.set('');
  }

  loadPreset(value: string): void {
    this.preset.set(value);
    const topic = this.playback.activeTopic();
    const sample = topic.sample;
    if (value === 'sample') this.inputText.set(JSON.stringify(sample, null, 2));
    else if (value === 'sorted' && topic.kind === 'matrix') this.inputText.set(JSON.stringify({ matrix: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], target: 5 }, null, 2));
    else if (value === 'reverse' && topic.kind === 'matrix') this.inputText.set(JSON.stringify({ matrix: [[9, 8, 7], [6, 5, 4], [3, 2, 1]], target: 5 }, null, 2));
    else if (value === 'sorted' && topic.kind === 'dp-table') this.inputText.set(JSON.stringify({ n: 6 }, null, 2));
    else if (value === 'reverse' && topic.kind === 'dp-table') this.inputText.set(JSON.stringify({ n: 12 }, null, 2));
    else if (value === 'sorted' && topic.kind === 'trie') this.inputText.set(JSON.stringify({ word: 'algorithm' }, null, 2));
    else if (value === 'reverse' && topic.kind === 'trie') this.inputText.set(JSON.stringify({ word: 'backtrack' }, null, 2));
    else if (value === 'sorted') this.inputText.set(JSON.stringify({ ...sample, nums: [1, 3, 5, 7, 9, 11] }, null, 2));
    else if (value === 'reverse') this.inputText.set(JSON.stringify({ ...sample, nums: [11, 9, 7, 5, 3, 1] }, null, 2));
    else this.inputText.set('');
    this.inputError.set('');
  }

  private validateInput(input: Record<string, unknown>): string | null {
    const topic = this.playback.activeTopic();
    if (topic.kind === 'matrix') {
      if (topic.runnerKey === 'n-queens') {
        const n = input['n'];
        return typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 8
          ? null
          : 'N-Queens input must be an integer n from 1 to 8.';
      }
      if (topic.runnerKey === 'sudoku') {
        const board = input['board'];
        return Array.isArray(board) && board.length === 9 &&
          board.every((row) => Array.isArray(row) && row.length === 9 &&
            row.every((value) => Number.isInteger(value) && value >= 0 && value <= 9))
          ? null
          : 'Sudoku input must be a 9 × 9 board containing digits from 0 to 9.';
      }
      const matrix = input['matrix'];
      if (!Array.isArray(matrix) || matrix.length === 0 || matrix.length > 16) return 'Matrix input must have between 1 and 16 rows.';
      const firstRow = matrix[0];
      if (!Array.isArray(firstRow) || firstRow.length === 0 || firstRow.length > 16) return 'Matrix input must have between 1 and 16 columns.';
      if (!matrix.every((row) => Array.isArray(row) && row.length === firstRow.length && row.every((cell) => typeof cell === 'number' && Number.isFinite(cell)))) {
        return 'Matrix rows must be rectangular and contain only finite numbers.';
      }
    }
    if (topic.kind === 'dp-table') {
      if (topic.runnerKey === 'knapsack') {
        const weights = input['weights'];
        const values = input['values'];
        const capacity = input['capacity'];
        if (!Array.isArray(weights) || weights.length === 0 || weights.length > 20 ||
          !weights.every((value) => typeof value === 'number' && Number.isFinite(value) && value > 0) ||
          !Array.isArray(values) || values.length !== weights.length ||
          !values.every((value) => typeof value === 'number' && Number.isFinite(value)) ||
          typeof capacity !== 'number' || !Number.isInteger(capacity) || capacity < 1 || capacity > 20) {
          return 'Knapsack input needs matching weights and values (1–20 items) and an integer capacity from 1 to 20.';
        }
        return null;
      }
      if (topic.runnerKey === 'lcs') {
        return typeof input['a'] === 'string' && typeof input['b'] === 'string' &&
          input['a'].length > 0 && input['b'].length > 0 && input['a'].length <= 16 && input['b'].length <= 16
          ? null
          : 'LCS input needs two non-empty strings, each at most 16 characters.';
      }
      if (topic.runnerKey === 'floyd-warshall') {
        const matrix = input['matrix'];
        return Array.isArray(matrix) && matrix.length > 0 && matrix.length <= 12 &&
          matrix.every((row) => Array.isArray(row) && row.length === matrix.length &&
            row.every((value) => typeof value === 'number' && Number.isFinite(value)))
          ? null
          : 'Floyd–Warshall requires a square numeric distance matrix of at most 12 × 12.';
      }
      const n = input['n'];
      const nums = input['nums'];
      if (n === undefined && nums === undefined) return 'Provide n or nums for this dynamic-programming trace.';
      if (n !== undefined && (typeof n !== 'number' || !Number.isInteger(n) || n < 2 || n > 20)) return 'Choose an integer n from 2 to 20.';
      if (nums !== undefined && (!Array.isArray(nums) || nums.length === 0 || nums.some((value) => typeof value !== 'number' || !Number.isFinite(value)))) {
        return 'DP input nums must be a non-empty list of finite numbers.';
      }
    }
    if (topic.kind === 'trie') {
      if (topic.runnerKey === 'trie') {
        const words = input['words'];
        return Array.isArray(words) && words.length > 0 && words.length <= 20 &&
          words.every((word) => typeof word === 'string' && word.length > 0 && word.length <= 24) &&
          typeof input['query'] === 'string' && input['query'].length <= 24
          ? null
          : 'Trie input needs up to 20 non-empty words and a query of at most 24 characters.';
      }
      if (typeof input['word'] !== 'string' || !input['word'].trim() || input['word'].length > 24) {
        return 'Enter a word with 1 to 24 characters.';
      }
    }
    if (topic.kind === 'tree' && topic.runnerKey === 'tree-traversal') {
      const root = input['root'];
      if (typeof root !== 'object' || root === null || Array.isArray(root)) return 'Tree traversal input must contain a root node.';
      return null;
    }
    if (topic.kind === 'graph' && topic.runnerKey === 'graph-bfs') {
      const adjacency = input['adjacency'];
      if (!Array.isArray(adjacency) || adjacency.length === 0 || adjacency.length > 32 ||
        adjacency.some((neighbors) => !Array.isArray(neighbors) ||
          neighbors.some((node) => !Number.isInteger(node) || node < 0 || node >= adjacency.length))) {
        return 'BFS input needs an adjacency list containing valid node indexes.';
      }
      return null;
    }
    if (topic.kind === 'graph' && topic.runnerKey === 'dijkstra') {
      const adjacency = input['adjacency'];
      if (!Array.isArray(adjacency) || adjacency.length === 0 || adjacency.length > 32 ||
        adjacency.some((neighbors) => !Array.isArray(neighbors) ||
          neighbors.some((edge) => !Array.isArray(edge) || edge.length !== 2 ||
            !Number.isInteger(edge[0]) || edge[0] < 0 || edge[0] >= adjacency.length ||
            typeof edge[1] !== 'number' || !Number.isFinite(edge[1]) || edge[1] < 0))) {
        return 'Dijkstra input needs weighted adjacency pairs with non-negative weights and valid node indexes.';
      }
      return null;
    }
    if (topic.kind === 'graph' && topic.runnerKey === 'bellman-ford') {
      const vertices = input['vertices'];
      const edges = input['edges'];
      if (typeof vertices !== 'number' || !Number.isInteger(vertices) || vertices < 1 || vertices > 32 ||
        !Array.isArray(edges) || edges.some((edge) => !Array.isArray(edge) || edge.length !== 3 ||
          !Number.isInteger(edge[0]) || edge[0] < 0 || edge[0] >= vertices ||
          !Number.isInteger(edge[1]) || edge[1] < 0 || edge[1] >= vertices ||
          typeof edge[2] !== 'number' || !Number.isFinite(edge[2]))) {
        return 'Bellman–Ford input needs a vertex count and [from, to, weight] edge triples.';
      }
      return null;
    }
    if (['array', 'linked-list', 'tree', 'graph', 'stack', 'queue'].includes(topic.kind)) {
      const values = input['nums'] ?? input['values'] ?? input['array'];
      if (!Array.isArray(values) || values.length === 0 || values.length > 32 || values.some((value) => typeof value !== 'number' || !Number.isFinite(value))) {
        return 'Enter between 1 and 32 finite numbers.';
      }
      if (topic.kind === 'graph' && input['edges'] !== undefined) {
        const edges = input['edges'];
        if (!Array.isArray(edges) || edges.some((edge) => !Array.isArray(edge) || edge.length !== 2 ||
          !edge.every((node) => Number.isInteger(node) && node >= 0 && node < values.length))) {
          return 'Graph edges must be pairs of node indexes within the supplied nums list.';
        }
      }
    }
    if (input['target'] !== undefined && (typeof input['target'] !== 'number' || !Number.isFinite(input['target']))) {
      return 'Target must be a finite number.';
    }
    if (['binary-search', 'two-sum', 'matrix-search'].includes(topic.id) || topic.runnerKey === 'search-matrix') {
      if (input['target'] === undefined) return 'Enter a numeric target for this search.';
    }
    if ((topic.id === 'binary-search' || topic.runnerKey === 'binary-search' || topic.id === 'two-sum') &&
      Array.isArray(input['nums'] ?? input['values'] ?? input['array'])) {
      const nums = input['nums'] ?? input['values'] ?? input['array'];
      if (!Array.isArray(nums)) return 'Search input nums must be an array.';
      if (nums.every((value): value is number => typeof value === 'number') && nums.some((value, index) => index > 0 && value < nums[index - 1])) {
        return 'This pattern requires nums sorted in ascending order.';
      }
    }
    return null;
  }

  async runCustomInput(): Promise<void> {
    const text = this.inputText().trim();
    let input: Record<string, unknown>;
    try {
      if (!text) throw new Error('Enter JSON or comma-separated numbers.');
      if (text.startsWith('{')) {
        const parsed: unknown = JSON.parse(text);
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('JSON input must be an object.');
        input = parsed as Record<string, unknown>;
      } else {
        const tokens = text.split(',').map((value) => value.trim());
        if (tokens.some((value) => value.length === 0)) throw new Error('CSV input cannot contain empty values.');
        const values = tokens.map(Number);
        if (values.some((value) => !Number.isFinite(value))) throw new Error('CSV input must contain only numbers.');
        input = { nums: values };
      }
      const validationError = this.validateInput(input);
      if (validationError) throw new Error(validationError);
      this.inputError.set('');
      await this.playback.loadTopic(this.playback.activeTopic(), input);
    } catch (error) {
      this.inputError.set(error instanceof Error ? error.message : 'Input could not be parsed.');
    }
  }

  metric(key: keyof TraceFrame['metrics']): number { return this.playback.current()?.metrics[key] ?? 0; }
}
