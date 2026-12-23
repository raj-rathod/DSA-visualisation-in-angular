import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DecimalPipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CHAPTERS } from '../core/dsa-catalog';
import { DsaPlaybackService } from '../core/dsa-playback.service';
import { ProgressService } from '../core/progress.service';
import { Project } from '../core/meta-data/meta-data';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [DecimalPipe, NgOptimizedImage, RouterLink],
  template: `
    <div class="home-shell">
      <section class="hero">
        <img class="hero-mesh" ngSrc="assets/hero/grid-mesh.svg" width="900" height="620" priority alt="">
        <div class="hero-copy">
          <span class="eyebrow">ALGORITHMS, MADE VISIBLE</span>
          <h1>Think in steps.<br><span>See the pattern.</span></h1>
          <p>A calm, hands-on space to explore the ideas behind data structures and algorithms — one decision at a time.</p>
          <div class="hero-actions">
            <a class="primary-button" routerLink="/studio/binary-search">Open the visualizer <span>↗</span></a>
            <a class="text-link" href="#patterns">Browse patterns <span>↓</span></a>
          </div>
          <div class="hero-meta"><span><b>17</b> A2Z chapters</span><i></i><span><b>10</b> guided traces</span><i></i><span><b>∞</b> ways to explore</span></div>
        </div>
        <div class="hero-card" aria-hidden="true">
          <div class="hero-card-top"><span>TRACE / 008</span><span class="live"><i></i> LIVE</span></div>
          <div class="mini-chart">
            @for (bar of [36, 58, 45, 82, 63, 100, 74]; track $index) {
              <div class="mini-column"><span class="mini-value" [style.height.%]="bar" [class.selected]="$index === 5"></span><small>{{ $index }}</small></div>
            }
          </div>
          <div class="hero-code"><span>mid</span> = floor((L + R) / 2)<br><b>target found</b> <em>· O(log n)</em></div>
          <div class="hero-progress"><span></span></div>
        </div>
      </section>

      <section class="content-section" id="patterns">
        <div class="section-heading">
          <div><span class="eyebrow">START WITH A PATTERN</span><h2>A good place to begin.</h2></div>
          <a class="subtle-link" routerLink="/studio">All visualizations <span>→</span></a>
        </div>
        @defer (on viewport) {
          <div class="pattern-grid">
            @for (topic of featured(); track topic.id) {
              <a class="pattern-card" [routerLink]="['/studio', topic.id]">
                <div class="pattern-top"><img [ngSrc]="'assets/patterns/' + topic.patternIcon + '.svg'" width="42" height="42" [alt]="topic.pattern + ' icon'"><span class="card-arrow">↗</span></div>
                <div class="pattern-card-title">{{ topic.title }}</div>
                <p>{{ topic.summary }}</p>
                <div class="pattern-card-foot"><span>{{ topic.pattern }}</span><span class="mono">{{ topic.time }}</span></div>
              </a>
            }
          </div>
        } @placeholder {
          <div class="pattern-grid skeleton-grid" aria-hidden="true">
            @for (item of [1, 2, 3, 4]; track item) { <div class="pattern-skeleton"></div> }
          </div>
        }
      </section>

      <section class="progress-section">
        <div class="progress-copy">
          <span class="eyebrow">YOUR LEARNING MAP</span>
          <h2>Progress, at your pace.</h2>
          <p>Mark chapters as you work through them. Your progress stays on this device.</p>
          <div class="progress-summary">                    <div class="progress-ring" [style.--progress]="Math.round(progress.completed().length / chapters.length * 100) + '%'"><div><strong>{{ progress.completed().length }}</strong><small>/ {{ chapters.length }}</small></div></div><span><b>chapters explored</b><small>{{ Math.round(progress.completed().length / chapters.length * 100) }}% of the A2Z path</small></span></div>
        </div>
        <div class="chapter-list">
          @for (chapter of chapters; track chapter; let i = $index) {
            <button class="chapter-row" (click)="progress.toggle(chapter)" [class.done]="progress.isComplete(chapter)">
              <span class="chapter-num mono">{{ (i + 1) | number:'2.0' }}</span><span class="chapter-name">{{ chapter }}</span>
              <span class="chapter-check">{{ progress.isComplete(chapter) ? '✓' : '+' }}</span>
            </button>
          }
          <a class="chapter-all" routerLink="/studio">Explore all topics <span>→</span></a>
        </div>
      </section>

      <section class="bottom-cta">
        <div><span class="eyebrow">READY WHEN YOU ARE</span><h2>Make the invisible, visible.</h2></div>
        <a class="primary-button" routerLink="/studio">Enter the studio <span>↗</span></a>
      </section>
      <section class="original-projects">
        <div class="section-heading"><div><span class="eyebrow">MORE FROM THE ORIGINAL SITE</span><h2>Keep exploring.</h2></div></div>
        <div class="project-links">
          @for (project of projects; track project.url) {
            <a class="project-link" [href]="project.url" target="_blank" rel="noreferrer">
              <span><b>{{ project.name }}</b><small>{{ project.description }}</small></span><span class="card-arrow">↗</span>
            </a>
          }
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host { display:block; }
    .home-shell { max-width:1320px; width:calc(100% - 80px); margin:0 auto; }
    .hero { min-height:490px; margin:28px 0 0; padding:74px clamp(28px,7vw,96px); display:flex; align-items:center; position:relative; overflow:hidden; border:1px solid var(--line); border-radius:18px; background:linear-gradient(110deg,var(--bg) 14%,color-mix(in srgb,var(--surface) 96%,transparent) 62%); }
    .hero-mesh { position:absolute; right:-3%; top:-11%; width:67%; height:auto; opacity:.8; pointer-events:none; }
    .hero-copy { position:relative; z-index:1; max-width:565px; }
    h1 { margin:23px 0 16px; font-size:clamp(42px,6.1vw,76px); line-height:1.07; letter-spacing:-.065em; font-weight:700; }
    h1 span { color:var(--cyan); }
    .hero-copy > p { max-width:455px; margin:0; color:var(--muted); font-size:14px; line-height:1.8; }
    .hero-actions { display:flex; align-items:center; gap:25px; margin-top:30px; }
    .text-link,.subtle-link { color:var(--muted); text-decoration:none; font-size:11px; transition:color .18s; }.text-link:hover,.subtle-link:hover { color:var(--text); }.text-link span { margin-left:4px; }
    .hero-meta { display:flex; align-items:center; gap:13px; margin-top:47px; color:var(--quiet); font-size:9px; }.hero-meta b { color:var(--muted); font:11px var(--mono); margin-right:3px; }.hero-meta i { width:3px; height:3px; border-radius:50%; background:var(--quiet); }
    .hero-card { position:absolute; right:8%; top:50%; transform:translateY(-44%); width:270px; padding:16px; border:1px solid #29384b; border-radius:12px; background:color-mix(in srgb,var(--surface) 94%,transparent); box-shadow:0 20px 80px #0005; }
    .hero-card-top { display:flex; justify-content:space-between; color:var(--quiet); font:9px var(--mono); letter-spacing:.1em; }.live { color:var(--green); display:flex; gap:6px; align-items:center; }.live i { width:5px; height:5px; border-radius:50%; background:var(--green); }
    .mini-chart { height:130px; display:flex; justify-content:space-between; align-items:flex-end; gap:9px; padding:14px 7px 0; border-bottom:1px solid var(--line); }.mini-column { height:100%; flex:1; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:6px; }.mini-value { display:block; width:100%; border-radius:3px 3px 0 0; background:linear-gradient(180deg,#26738b,#183a4b); }.mini-value.selected { background:linear-gradient(180deg,var(--cyan),#237087); }.mini-column small { color:var(--quiet); font:8px var(--mono); }
    .hero-code { padding:13px 2px 8px; color:var(--muted); font:9px/1.8 var(--mono); }.hero-code span { color:var(--violet); }.hero-code b { color:var(--green); font-weight:400; }.hero-code em { color:var(--quiet); font-style:normal; }
    .hero-progress { height:2px; background:var(--line); margin:8px 0 1px; }.hero-progress span { display:block; width:67%; height:100%; background:var(--cyan); }
    .content-section { padding:84px 0 20px; }.section-heading { display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:24px; }.section-heading h2,.progress-copy h2,.bottom-cta h2 { margin:12px 0 0; font-size:25px; letter-spacing:-.045em; }.subtle-link { padding-bottom:5px; }
    .pattern-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:13px; }.pattern-card { padding:18px; min-height:199px; display:flex; flex-direction:column; text-decoration:none; border:1px solid var(--line); border-radius:11px; background:var(--surface); transition:transform .2s,border-color .2s; }.pattern-card:hover { transform:translateY(-3px); border-color:#40516a; }.pattern-top { display:flex; justify-content:space-between; align-items:flex-start; }.pattern-top img { object-fit:contain; }.card-arrow { color:var(--quiet); font-size:14px; }.pattern-card-title { margin-top:14px; font-size:13px; font-weight:700; }.pattern-card p { flex:1; margin:8px 0 15px; color:var(--muted); font-size:10px; line-height:1.65; }.pattern-card-foot { display:flex; justify-content:space-between; color:var(--quiet); font-size:9px; }.pattern-card-foot .mono { color:var(--cyan); }
    .progress-section { margin:75px 0 25px; padding:36px 38px; display:grid; grid-template-columns:1fr 1fr; gap:70px; border:1px solid var(--line); border-radius:15px; background:var(--surface-soft); }.progress-copy h2 { font-size:27px; }.progress-copy > p { max-width:380px; color:var(--muted); font-size:11px; line-height:1.8; }.progress-summary { display:flex; align-items:center; gap:14px; margin-top:28px; }.progress-ring { width:57px; height:57px; border-radius:50%; display:grid; place-items:center; background:conic-gradient(var(--cyan) var(--progress, 0%),var(--line) 0); position:relative; }.progress-ring::before { content:""; position:absolute; inset:5px; border-radius:50%; background:var(--surface-soft); }.progress-ring div { position:relative; font-family:var(--mono); }.progress-ring strong { font-size:14px; }.progress-ring small { color:var(--quiet); font-size:9px; }.progress-summary > span { display:flex; flex-direction:column; gap:5px; font-size:10px; }.progress-summary > span small { color:var(--muted); }
    .chapter-list { display:flex; max-height:320px; overflow:auto; flex-direction:column; }.chapter-row { min-height:40px; padding:0; display:flex; align-items:center; gap:13px; color:var(--muted); background:transparent; text-align:left; border:0; border-bottom:1px solid var(--line-soft); cursor:pointer; }.chapter-row:hover { color:var(--text); }.chapter-num { color:var(--quiet); font-size:9px; }.chapter-name { flex:1; font-size:11px; }.chapter-check { width:19px; height:19px; display:grid; place-items:center; border:1px solid var(--line); border-radius:50%; font-size:11px; }.chapter-row.done .chapter-check { color:var(--green); border-color:color-mix(in srgb,var(--green) 50%,var(--line)); background:color-mix(in srgb,var(--green) 10%,transparent); }.chapter-row.done .chapter-name { color:var(--green); }.chapter-all { padding-top:14px; color:var(--cyan); text-decoration:none; font-size:10px; }.chapter-all span { padding-left:5px; }
    .pattern-skeleton { min-height:199px; position:relative; overflow:hidden; border:1px solid var(--line); border-radius:11px; background:var(--surface); }
    .pattern-skeleton::after { content:""; position:absolute; inset:0; background:linear-gradient(110deg,transparent 25%,color-mix(in srgb,var(--surface-raised) 75%,transparent) 50%,transparent 75%); transform:translateX(-100%); animation:skeleton-shift 1.8s ease-in-out infinite; }
    @keyframes skeleton-shift { to { transform:translateX(100%); } }
    .bottom-cta { padding:48px 0 55px; display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--line); margin-top:55px; }.bottom-cta h2 { font-size:24px; }
    .original-projects { padding-bottom:55px; }.project-links { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }.project-link { display:flex; justify-content:space-between; gap:14px; padding:15px; color:var(--text); text-decoration:none; border:1px solid var(--line); border-radius:9px; background:var(--surface); transition:border-color .18s ease; }.project-link:hover { border-color:var(--quiet); }.project-link > span:first-child { display:flex; flex-direction:column; gap:6px; }.project-link b { font-size:10px; }.project-link small { color:var(--muted); font-size:9px; line-height:1.6; }
    @media(max-width:1000px) { .hero-card { right:4%; width:230px; }.hero { padding-left:6%; }.hero-copy { max-width:490px; }.pattern-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    @media(max-width:700px) { .home-shell { width:calc(100% - 32px); }.hero { min-height:465px; padding:55px 24px 40px; }.hero-mesh { width:115%; right:-45%; opacity:.48; }.hero-card { display:none; }.hero-meta { flex-wrap:wrap; gap:9px; margin-top:38px; }.hero-copy > p { font-size:12px; }.content-section { padding-top:58px; }.section-heading { align-items:flex-start; gap:16px; }.section-heading h2 { font-size:21px; }.pattern-grid { gap:9px; }.pattern-card { padding:13px; min-height:190px; }.progress-section { margin-top:50px; padding:25px 20px; grid-template-columns:1fr; gap:25px; }.progress-copy h2 { font-size:23px; }.bottom-cta { margin-top:35px; align-items:flex-start; flex-direction:column; gap:20px; }.project-links { grid-template-columns:1fr; } }
    @media(max-width:430px) { .pattern-grid { grid-template-columns:1fr; }.pattern-card { min-height:165px; }.hero-actions { align-items:flex-start; flex-direction:column; gap:16px; }.hero-meta { font-size:8px; } }
    .hero-copy > p,.pattern-card p,.progress-copy > p,.project-link small { font-size:15px; line-height:1.75; }
    .hero-meta,.hero-meta b,.text-link,.subtle-link,.chapter-all { font-size:12px; }
    .pattern-card-title,.chapter-name,.project-link b { font-size:15px; }
    .pattern-card-foot,.progress-summary > span,.chapter-num,.chapter-check,.project-link { font-size:13px; }
    .progress-summary > span small,.progress-ring small { font-size:12px; }
    .hero-card-top,.hero-code,.mini-column small { font-size:11px; }
    .hero-meta i { flex:0 0 auto; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  readonly progress = inject(ProgressService);
  private readonly playback = inject(DsaPlaybackService);
  readonly chapters = CHAPTERS;
  readonly projects = Project;
  readonly featured = computed(() => {
    const topics = this.playback.topics();
    return ['binary-search', 'two-sum', 'linked-list-cycle', 'fibonacci-dp']
      .map((id) => topics.find((topic) => topic.id === id))
      .filter((topic) => topic !== undefined);
  });
  readonly Math = Math;
}
