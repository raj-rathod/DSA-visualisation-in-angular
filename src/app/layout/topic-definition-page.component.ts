import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe, JsonPipe, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DsaPlaybackService } from '../core/dsa-playback.service';
import { buildTopicLesson } from '../core/topic-lesson';

@Component({
  selector: 'app-topic-definition-page',
  standalone: true,
  imports: [DecimalPipe, JsonPipe, NgOptimizedImage, RouterLink],
  template: `
    @if (topic(); as current) {
      <main class="lesson-shell">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a routerLink="/">Overview</a><span>/</span><a routerLink="/studio">Studio</a><span>/</span><span>{{ current.chapter }}</span>
        </nav>
        <header class="lesson-hero">
          <div class="hero-copy">
            <span class="eyebrow">{{ current.chapter }} · {{ current.pattern }}</span>
            <h1>{{ current.title }}<span>.</span></h1>
            <p>{{ current.summary }}</p>
            <div class="hero-actions">
              <a class="primary-button" [routerLink]="['/studio', current.id]">Visualize this topic <span>↗</span></a>
              <a class="quiet-link" routerLink="/studio">Browse all topics</a>
            </div>
          </div>
          <img class="lesson-icon" [ngSrc]="'assets/patterns/' + current.patternIcon + '.svg'" width="86" height="86" [alt]="current.pattern + ' icon'">
        </header>

        @if (lesson(); as details) {
          <section class="lesson-grid">
            <article class="lesson-card definition-card">
              <span class="eyebrow">THE IDEA</span>
              <h2>What it is</h2>
              <p>{{ details.definition }}</p>
              <div class="mental-model"><span>MENTAL MODEL</span><p>{{ details.mentalModel }}</p></div>
            </article>
            <aside class="complexity-card">
              <span class="eyebrow">COST MODEL</span>
              <div class="complexity"><small>TIME</small><b>{{ current.time }}</b></div>
              <div class="complexity"><small>SPACE</small><b>{{ current.space }}</b></div>
              <p>{{ details.complexity }}</p>
            </aside>
          </section>

          <section class="content-grid">
            <article class="lesson-card">
              <span class="eyebrow">FROM INPUT TO ANSWER</span><h2>How it works</h2>
              <ol class="steps">
                @for (step of details.steps; track $index) {
                  <li><span class="step-num">{{ ($index + 1) | number:'2.0' }}</span><p>{{ step }}</p></li>
                }
              </ol>
            </article>
            <article class="lesson-card example-card">
              <span class="eyebrow">TRACE A CONCRETE CASE</span><h2>Example</h2>
              <pre>{{ current.sample | json }}</pre>
              <p>{{ details.example }}</p>
              @for (section of exampleMaterial(); track section.title) {
                <section class="example-illustration">
                  <h3>{{ section.title }}</h3>
                  <div class="example-image-content" [innerHTML]="section.html"></div>
                </section>
              }
              <a class="inline-link" [routerLink]="['/studio', current.id]">Open this example in the studio <span>→</span></a>
            </article>
          </section>

          <section class="content-grid lower-grid">
            <article class="lesson-card">
              <span class="eyebrow">WHERE IT HELPS</span><h2>Common applications</h2>
              <ul class="clean-list">
                @for (item of details.applications; track item) { <li>{{ item }}</li> }
              </ul>
            </article>
            <article class="lesson-card pitfalls-card">
              <span class="eyebrow">THINGS TO CHECK</span><h2>Common pitfalls</h2>
              <ul class="clean-list">
                @for (item of details.pitfalls; track item) { <li>{{ item }}</li> }
              </ul>
            </article>
          </section>

          @if (guideSections().length) {
            <section class="original-material">
              <span class="eyebrow">FROM THE ORIGINAL LEARNING MATERIAL</span>
              <h2>More about {{ current.title }}</h2>
              <div class="guide-grid">
                @for (section of guideSections(); track section.title) {
                  <details class="guide-card">
                    <summary>{{ section.title }}</summary>
                    <div class="guide-content" [innerHTML]="section.html"></div>
                  </details>
                }
              </div>
            </section>
          }
          <footer class="lesson-footer">
            <a class="quiet-link" routerLink="/studio">← Back to topic explorer</a>
            <a class="primary-button" [routerLink]="['/studio', current.id]">Start the visualization <span>↗</span></a>
          </footer>
        }
      </main>
    } @else {
      <main class="lesson-shell unavailable">
        <span class="eyebrow">TOPIC NOT FOUND</span><h1>This lesson is not in the catalog.</h1>
        <a class="primary-button" routerLink="/studio">Browse topics <span>→</span></a>
      </main>
    }
  `,
  styles: [`
    :host { display:block; }
    .lesson-shell { max-width:1120px; width:calc(100% - 48px); margin:0 auto; padding:32px 0 70px; }
    .breadcrumbs { display:flex; align-items:center; gap:10px; color:var(--quiet); font-size:10px; }.breadcrumbs a { color:var(--muted); text-decoration:none; }.breadcrumbs a:hover,.quiet-link:hover { color:var(--text); }
    .lesson-hero { min-height:300px; margin:24px 0 18px; padding:clamp(25px,5vw,58px); display:flex; align-items:center; justify-content:space-between; gap:28px; border:1px solid var(--line); border-radius:15px; background:radial-gradient(ellipse at 80% 40%,color-mix(in srgb,var(--cyan) 9%,var(--surface)) 0, var(--surface) 56%); }
    .hero-copy { max-width:700px; }.eyebrow { color:var(--cyan); font:9px var(--mono); letter-spacing:.1em; text-transform:uppercase; }.lesson-hero h1 { margin:18px 0 13px; font-size:clamp(34px,5vw,58px); letter-spacing:-.06em; line-height:1.1; }.lesson-hero h1 span { color:var(--cyan); }.lesson-hero p { max-width:640px; margin:0; color:var(--muted); font-size:13px; line-height:1.8; }.lesson-icon { flex:0 0 auto; width:86px; height:86px; opacity:.8; }
    .hero-actions { display:flex; align-items:center; gap:20px; margin-top:24px; }.primary-button { min-height:38px; padding:0 14px; display:inline-flex; align-items:center; gap:16px; border:1px solid color-mix(in srgb,var(--cyan) 42%,var(--line)); border-radius:7px; color:var(--cyan); background:color-mix(in srgb,var(--cyan) 9%,var(--surface)); text-decoration:none; font-size:10px; }.quiet-link { color:var(--muted); text-decoration:none; font-size:10px; }
    .lesson-grid { display:grid; grid-template-columns:minmax(0,1fr) 265px; gap:14px; }.content-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; margin-top:14px; }.lesson-card,.complexity-card { min-width:0; padding:22px; border:1px solid var(--line); border-radius:11px; background:var(--surface); }.lesson-card h2,.complexity-card h2,.original-material h2 { margin:10px 0 12px; font-size:19px; letter-spacing:-.04em; }.lesson-card > p,.complexity-card > p { color:var(--muted); font-size:11px; line-height:1.85; }.definition-card > p { font-size:12px; }.mental-model { margin-top:22px; padding:14px; border-left:2px solid var(--cyan); border-radius:0 7px 7px 0; background:var(--surface-soft); }.mental-model > span,.complexity small { color:var(--quiet); font:8px var(--mono); letter-spacing:.09em; }.mental-model p { margin:8px 0 0; color:var(--muted); font-size:10px; line-height:1.8; }
    .complexity-card { background:var(--surface-soft); }.complexity { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:14px 0; border-bottom:1px solid var(--line); }.complexity b { color:var(--cyan); font:12px var(--mono); }.complexity-card > p { margin:14px 0 0; font-size:9px; }
    .steps,.clean-list { margin:18px 0 0; padding:0; list-style:none; }.steps li { display:flex; align-items:flex-start; gap:13px; padding:11px 0; border-top:1px solid var(--line-soft); }.step-num { padding-top:2px; color:var(--cyan); font:9px var(--mono); }.steps p { margin:0; color:var(--muted); font-size:10px; line-height:1.8; }.example-card pre { max-width:100%; max-height:360px; overflow:auto; overflow-wrap:anywhere; white-space:pre-wrap; margin:17px 0; padding:14px; border:1px solid var(--line); border-radius:7px; color:var(--violet); background:var(--surface-soft); font:10px/1.7 var(--mono); }.example-card > p { font-size:10px; }.inline-link { display:inline-block; margin-top:6px; color:var(--cyan); text-decoration:none; font-size:10px; }.inline-link span { padding-left:5px; }
    .clean-list { display:grid; gap:12px; }.clean-list li { position:relative; padding-left:17px; color:var(--muted); font-size:10px; line-height:1.7; }.clean-list li::before { content:""; position:absolute; top:.6em; left:0; width:5px; height:5px; border-radius:50%; background:var(--cyan); }.pitfalls-card .clean-list li::before { background:var(--amber); }
    .original-material { margin-top:38px; }.original-material h2 { margin-bottom:18px; }.guide-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; }.guide-card { min-width:0; align-self:start; overflow:hidden; border:1px solid var(--line); border-radius:8px; background:var(--surface); }.guide-card summary { padding:13px 15px; color:var(--text); cursor:pointer; font-size:10px; }.guide-content { min-width:0; max-height:420px; overflow:auto; padding:0 15px 15px; color:var(--muted); font-size:10px; line-height:1.75; }.guide-content h4 { color:var(--text); font-size:11px; }.lesson-footer { display:flex; justify-content:space-between; align-items:center; margin-top:34px; padding-top:22px; border-top:1px solid var(--line); }.unavailable { min-height:55vh; display:flex; flex-direction:column; justify-content:center; align-items:flex-start; gap:15px; }.unavailable h1 { max-width:500px; margin:0; font-size:32px; }
    @media(max-width:720px) { .lesson-shell { width:calc(100% - 30px); padding-top:22px; }.lesson-hero { min-height:0; padding:27px 22px; }.lesson-icon { width:52px; height:52px; }.lesson-grid,.content-grid { grid-template-columns:1fr; }.complexity-card { display:grid; grid-template-columns:1fr 1fr; gap:0 16px; }.complexity-card > .eyebrow,.complexity-card > p { grid-column:1/-1; }.complexity-card > p { margin-bottom:2px; }.guide-grid { grid-template-columns:1fr; } }
    @media(max-width:430px) { .lesson-hero { align-items:flex-start; }.lesson-icon { display:none; }.hero-actions { align-items:flex-start; flex-direction:column; gap:13px; }.lesson-card,.complexity-card { padding:17px; }.lesson-footer { align-items:flex-start; flex-direction:column-reverse; gap:16px; } }
    .lesson-card > p,.mental-model p,.complexity-card > p,.steps p,.clean-list li,.example-card pre,.guide-content { font-size:15px; line-height:1.8; }
    .guide-card summary,.inline-link,.quiet-link,.breadcrumbs { font-size:13px; }
    .eyebrow,.complexity small,.step-num,.primary-button { font-size:11px; }
    .mental-model > span { font-size:10px; }
    .example-card pre { font-size:13px; }
    .unavailable .eyebrow { font-size:11px; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopicDefinitionPageComponent {
  private readonly playback = inject(DsaPlaybackService);
  private readonly route = inject(ActivatedRoute);
  private readonly topicId = signal<string | null>(null);
  readonly topic = computed(() => this.playback.topics().find((topic) => topic.id === this.topicId()));
  readonly lesson = computed(() => {
    const topic = this.topic();
    return topic ? buildTopicLesson(topic) : undefined;
  });
  readonly exampleMaterial = computed(() =>
    (this.topic()?.learningSections ?? []).filter((section) => ['Example', 'Illustration'].includes(section.title)),
  );
  readonly guideSections = computed(() =>
    (this.topic()?.learningSections ?? []).filter((section) => !['Example', 'Illustration'].includes(section.title)),
  );

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => this.topicId.set(params.get('topic')));
  }
}
