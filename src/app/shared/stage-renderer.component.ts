import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DecimalPipe, NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { TraceFrame } from '../core/visualizer.models';

@Component({
  selector: 'app-stage-renderer',
  standalone: true,
  imports: [DecimalPipe, NgOptimizedImage, NgTemplateOutlet],
  template: `
    @if (frame(); as active) {
      <section class="stage" aria-label="Algorithm visualization stage">
        <div class="stage-head">
          <span class="stage-label"><i></i> LIVE TRACE</span>
          <span class="stage-counter mono">STEP {{ index() + 1 | number:'2.0' }} <b>/</b> {{ total() | number:'2.0' }}</span>
        </div>
        <div class="visual">
          @switch (active.state.kind) {
            @case ('array') {
              <div class="array-stage">
                <div class="bars">
                  @for (value of active.state.values; track $index) {
                    <div class="bar-column">
                      @if (pointerAt($index); as pointers) {
                        <div class="pointer-stack">
                          @for (pointer of pointers; track pointer) { <span class="pointer-tag" [class]="pointerClass(pointer)">{{ pointer }}</span> }
                        </div>
                      }
                      <div class="bar" [class.hot]="active.state.highlights.includes($index)" [class.found]="pointerAt($index)?.includes('found')" [style.height.%]="barHeight(value)">
                        <span>{{ value }}</span>
                      </div>
                      <span class="array-index mono">{{ $index }}</span>
                    </div>
                  }
                </div>
              </div>
            }
            @case ('matrix') {
              <div class="matrix-stage">
                @for (row of active.state.matrix; track $index; let rowIndex = $index) {
                  <div class="matrix-row">
                    @for (value of row; track $index; let colIndex = $index) {
                      <div class="matrix-cell" [class.active]="active.state.activeCell?.[0] === rowIndex && active.state.activeCell?.[1] === colIndex">{{ value }}<small>{{ rowIndex }},{{ colIndex }}</small></div>
                    }
                  </div>
                }
              </div>
            }
            @case ('linked-list') {
              <div class="linked-stage">
                @for (node of active.state.nodes; track node.id; let nodeIndex = $index) {
                  <div class="list-node-wrap">
                    <div class="list-node" [class.node-active]="node.status === 'active'" [class.node-visited]="node.status === 'visited'">
                      <span>{{ node.label }}</span>
                      @if (pointerAt(nodeIndex); as pointers) { <small>@for (pointer of pointers; track pointer) { {{ pointer }} } </small> }
                    </div>
                  @if (nodeIndex < active.state.nodes.length - 1) {
                    <svg class="connector" viewBox="0 0 36 16" aria-hidden="true">
                      <path d="M1 8h29m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      <circle class="flow-dot" cx="3" cy="8" r="2" />
                    </svg>
                  }
                  </div>
                }
              </div>
            }
            @case ('tree') { <ng-container [ngTemplateOutlet]="nodeGraph" /> }
            @case ('graph') { <ng-container [ngTemplateOutlet]="nodeGraph" /> }
            @case ('trie') { <ng-container [ngTemplateOutlet]="nodeGraph" /> }
            @case ('dp-table') {
              <div class="matrix-stage dp-stage">
                @for (row of active.state.matrix; track $index; let rowIndex = $index) {
                  <div class="matrix-row">
                    @for (value of row; track $index; let colIndex = $index) {
                      <div class="matrix-cell" [class.active]="active.state.activeCell?.[0] === rowIndex && active.state.activeCell?.[1] === colIndex" [class.dependency]="active.state.dependencies.includes(rowIndex + ',' + colIndex)">{{ value }}<small>f[{{ rowIndex }}]</small></div>
                    }
                  </div>
                }
              </div>
            }
            @case ('stack') {
              <div class="structure-stage stack-stage">
                <span class="structure-label mono">TOP</span>
                @for (value of active.state.values; track $index; let valueIndex = $index) {
                  <div class="structure-cell" [class.structure-active]="active.state.highlights.includes(valueIndex)">{{ value }}</div>
                }
                @if (active.state.values.length === 0) { <span class="structure-empty">Empty stack</span> }
                <span class="structure-label mono">BOTTOM</span>
              </div>
            }
            @case ('queue') {
              <div class="structure-stage queue-stage">
                <div class="queue-labels"><span class="structure-label mono">FRONT</span><span class="structure-label mono">REAR</span></div>
                <div class="queue-cells">
                  @for (value of active.state.values; track $index; let valueIndex = $index) {
                    <div class="structure-cell" [class.structure-active]="active.state.highlights.includes(valueIndex)">{{ value }}</div>
                  }
                  @if (active.state.values.length === 0) { <span class="structure-empty">Empty queue</span> }
                </div>
              </div>
            }
          }
          <ng-template #nodeGraph>
            <div class="graph-stage">
              <svg viewBox="0 0 100 100" role="img" aria-label="Node and edge visualization">
                @for (edge of active.state.edges; track edge.from + edge.to) {
                  @if (node(edge.from); as from) {
                    @if (node(edge.to); as to) {
                      <line [attr.x1]="from.x" [attr.y1]="from.y" [attr.x2]="to.x" [attr.y2]="to.y" [class.edge-active]="edge.status === 'active'" [class.edge-relaxed]="edge.status === 'relaxed'" />
                    }
                  }
                }
                @for (item of active.state.nodes; track item.id) {
                  <g [attr.transform]="'translate(' + item.x + ' ' + item.y + ')'">
                    <circle r="5.5" [class.node-current]="item.status === 'active'" [class.node-done]="item.status === 'visited' || item.status === 'found'" [class.node-frontier]="item.status === 'frontier'" />
                    <text y="1.4">{{ item.label }}</text>
                  </g>
                }
              </svg>
              <div class="graph-key"><span><i class="key-active"></i> Current</span><span><i class="key-visited"></i> Visited</span><span><i class="key-frontier"></i> Frontier</span></div>
            </div>
          </ng-template>
        </div>
        <div class="trace-note"><span class="note-mark">↳</span><p>{{ active.note }}</p></div>
      </section>
    } @else {
      <section class="stage empty-stage">
        <img ngSrc="assets/empty/no-trace.svg" width="240" height="180" alt="" priority>
        <p>Preparing a fresh trace…</p>
      </section>
    }
  `,
  styles: [`
    :host { display:block; min-width:0; }
    .stage { min-height:390px; border:1px solid var(--line); background:var(--surface); border-radius:14px; overflow:hidden; }
    .stage-head { height:48px; padding:0 19px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--line-soft); }
    .stage-label { display:flex; align-items:center; gap:8px; color:var(--muted); font:500 9px var(--mono); letter-spacing:.13em; }
    .stage-label i { width:6px; height:6px; border-radius:50%; background:var(--green); box-shadow:0 0 10px var(--green); }
    .stage-counter { color:var(--muted); font-size:10px; letter-spacing:.06em; }
    .stage-counter b { color:var(--quiet); padding:0 4px; font-weight:400; }
    .visual { min-height:294px; display:flex; align-items:center; justify-content:center; padding:30px 22px 22px; overflow:auto; }
    .array-stage { width:min(100%,640px); height:222px; display:flex; align-items:flex-end; }
    .bars { width:100%; height:100%; display:flex; align-items:flex-end; justify-content:center; gap:clamp(7px,2vw,19px); border-bottom:1px solid var(--line); }
    .bar-column { position:relative; height:100%; flex:1; max-width:64px; min-width:24px; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; }
    .bar { width:100%; min-height:16px; border:1px solid #315366; border-bottom:0; background:linear-gradient(180deg,#1c4a5b,#18303f); color:#a5eafa; border-radius:5px 5px 0 0; display:flex; justify-content:center; align-items:flex-start; padding-top:8px; font:11px var(--mono); transition:background .2s ease,transform .2s ease; }
    .bar.hot { background:linear-gradient(180deg,#f6bd60,#7c5628); border-color:#f6bd60; color:#1a1207; transform:translateY(-3px); }
    .bar.found { background:linear-gradient(180deg,#5ed6a0,#206d50); border-color:#5ed6a0; color:#061b11; }
    .array-index { position:absolute; bottom:-23px; color:var(--quiet); font-size:9px; }
    .pointer-stack { position:absolute; bottom:calc(100% + 7px); display:flex; gap:3px; }
    .pointer-tag { border-radius:4px; padding:3px 5px; background:color-mix(in srgb,var(--cyan) 16%,var(--surface)); color:var(--cyan); font:9px var(--mono); }
    .pointer-tag[class*="amber"] { color:var(--amber); background:color-mix(in srgb,var(--amber) 14%,var(--surface)); }
    .pointer-tag[class*="violet"] { color:var(--violet); }
    .matrix-stage { display:flex; flex-direction:column; gap:6px; }
    .matrix-row { display:flex; gap:6px; justify-content:center; }
    .matrix-cell { width:clamp(46px,7vw,67px); height:56px; display:grid; place-content:center; gap:3px; text-align:center; border:1px solid var(--line); border-radius:7px; background:var(--surface-raised); color:var(--text); font:14px var(--mono); transition:background .2s,border-color .2s; }
    .matrix-cell small { color:var(--quiet); font:8px var(--mono); }
    .matrix-cell.active { border-color:var(--amber); color:var(--amber); background:color-mix(in srgb,var(--amber) 13%,var(--surface)); }
    .dp-stage .matrix-cell { width:68px; height:58px; }
    .dp-stage .matrix-cell.dependency { border-color:var(--violet); background:color-mix(in srgb,var(--violet) 13%,var(--surface)); }
    .structure-stage { display:flex; align-items:center; justify-content:center; gap:6px; min-width:min(100%,420px); }
    .stack-stage { min-height:200px; flex-direction:column; }
    .structure-label { color:var(--quiet); font-size:8px; letter-spacing:.1em; }
    .structure-cell { min-width:46px; min-height:39px; display:grid; place-items:center; padding:6px 12px; border:1px solid var(--line); border-radius:6px; background:var(--surface-raised); color:var(--text); font:12px var(--mono); }
    .stack-stage .structure-cell { width:125px; min-height:31px; border-radius:3px; }
    .structure-cell.structure-active { border-color:var(--cyan); color:var(--cyan); background:color-mix(in srgb,var(--cyan) 12%,var(--surface)); }
    .structure-empty { color:var(--quiet); font-size:10px; }
    .queue-stage { flex-direction:column; }
    .queue-labels { width:100%; display:flex; justify-content:space-between; }
    .queue-cells { min-height:56px; width:100%; display:flex; align-items:center; gap:6px; padding:8px; border:1px solid var(--line); border-radius:8px; background:var(--surface-soft); overflow:auto; }
    .linked-stage { width:100%; display:flex; align-items:center; justify-content:center; gap:2px; overflow:auto; padding:42px 4px; }
    .list-node-wrap { display:flex; align-items:center; gap:7px; flex:0 0 auto; }
    .list-node { min-width:54px; height:52px; display:flex; flex-direction:column; gap:3px; align-items:center; justify-content:center; border:1px solid var(--line); background:var(--surface-raised); border-radius:9px; font:12px var(--mono); position:relative; }
    .list-node.node-active { border-color:var(--cyan); color:var(--cyan); box-shadow:0 0 18px #54d8f220; }
    .list-node.node-visited { border-color:var(--green); color:var(--green); }
    .list-node small { position:absolute; top:-21px; color:var(--amber); font:9px var(--mono); white-space:nowrap; }
    .connector { flex:0 0 28px; width:28px; height:16px; overflow:visible; color:var(--quiet); }
    .flow-dot { fill:var(--cyan); animation:connector-flow 1.5s ease-in-out infinite alternate; transform-box:fill-box; transform-origin:center; }
    @keyframes connector-flow { to { transform:translateX(17px); opacity:.3; } }
    .graph-stage { width:min(100%,480px); }
    .graph-stage svg { width:100%; height:245px; overflow:visible; }
    .graph-stage line { stroke:#536278; stroke-width:.65; stroke-dasharray:1.6 1.2; }
    .graph-stage line.edge-active { stroke:var(--cyan); stroke-width:1.2; }
    .graph-stage line.edge-relaxed { stroke:var(--green); stroke-width:1; }
    .graph-stage circle { fill:var(--surface-raised); stroke:#536278; stroke-width:1; }
    .graph-stage circle.node-current { fill:#54d8f2; stroke:#54d8f2; }
    .graph-stage circle.node-done { fill:#5ed6a0; stroke:#5ed6a0; }
    .graph-stage circle.node-frontier { fill:#111827; stroke:#8d9bff; }
    .graph-stage text { text-anchor:middle; fill:var(--text); font:3.1px var(--mono); }
    .graph-key { display:flex; justify-content:center; gap:20px; color:var(--muted); font:9px var(--mono); }
    .graph-key span { display:flex; align-items:center; gap:6px; }
    .graph-key i { display:inline-block; width:7px; height:7px; border-radius:50%; background:var(--cyan); }
    .graph-key .key-visited { background:var(--green); }.graph-key .key-frontier { background:var(--indigo); }
    .trace-note { min-height:48px; padding:11px 18px; border-top:1px solid var(--line-soft); display:flex; align-items:flex-start; gap:10px; }
    .note-mark { color:var(--cyan); font:15px var(--mono); }.trace-note p { margin:1px 0 0; color:var(--muted); font-size:11px; line-height:1.6; }
    .empty-stage { display:flex; flex-direction:column; align-items:center; justify-content:center; color:var(--muted); font-size:12px; }.empty-stage p { margin:0; }
    @media(max-width:640px) { .stage { min-height:340px; } .visual { min-height:250px; padding:22px 12px; } .array-stage { height:190px; } .graph-stage svg { height:210px; } .dp-stage .matrix-cell { width:53px; } .queue-stage { min-width:100%; }.structure-cell { min-width:38px; padding:5px 9px; } }
    .stage-label,.stage-counter,.array-index,.pointer-tag,.matrix-cell small,.structure-label,.list-node small,.graph-key,.trace-note p { font-size:12px; }
    .trace-note p,.empty-stage { line-height:1.7; }
    .matrix-cell small { font-size:10px; }
    .structure-cell { font-size:15px; }
    .list-node { font-size:15px; }
    .graph-key { font-size:11px; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StageRendererComponent {
  readonly frame = input<TraceFrame | null>(null);
  readonly index = input(0);
  readonly total = input(0);
  readonly maxValue = computed(() => Math.max(1, ...(this.frame()?.state.values.map(Math.abs) ?? [1])));

  barHeight(value: number): number { return Math.max(10, Math.abs(value) / this.maxValue() * 88); }
  pointerAt(index: number): string[] {
    const frame = this.frame();
    if (!frame) return [];
    const pointerLabels = Object.entries(frame.state.pointers)
      .filter(([, position]) => Array.isArray(position) ? position.includes(index) : position === index)
      .map(([name]) => name);
    if (frame.state.highlights.includes(index) && pointerLabels.length === 0) pointerLabels.push('compare');
    return pointerLabels;
  }
  pointerClass(pointer: string): string {
    if (['L', 'R'].includes(pointer.toUpperCase())) return 'amber-pointer';
    if (pointer === 'mid') return 'violet-pointer';
    return '';
  }
  node(id: string) { return this.frame()?.state.nodes.find((item) => item.id === id); }
}
