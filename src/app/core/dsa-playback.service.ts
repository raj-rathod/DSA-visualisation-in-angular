import { Injectable, computed, signal } from '@angular/core';
import { CHAPTERS, DSA_TOPICS } from './dsa-catalog';
import { loadPackageCatalog, runTopicWithFallback } from './dsa-adapter';
import { DsaTopic, TraceFrame } from './visualizer.models';

@Injectable({ providedIn: 'root' })
export class DsaPlaybackService {
  readonly topics = signal(DSA_TOPICS);
  readonly chapters = CHAPTERS;
  readonly patterns = computed(() => [...new Set(this.topics().map((topic) => topic.pattern))]);
  readonly activeTopic = signal<DsaTopic>(DSA_TOPICS[0]);
  readonly steps = signal<TraceFrame[]>([]);
  readonly index = signal(0);
  readonly playing = signal(false);
  readonly speed = signal(1);
  readonly source = signal<'package' | 'local'>('local');
  readonly current = computed(() => this.steps()[this.index()] ?? null);
  readonly complete = computed(() => this.steps().length > 0 && this.index() >= this.steps().length - 1);
  private timer?: ReturnType<typeof setInterval>;
  private requestId = 0;

  constructor() { void this.initialize(); }

  private async initialize(): Promise<void> {
    const topics = await loadPackageCatalog();
    this.topics.set(topics);
    const initial = topics.find((topic) => topic.runnerKey === 'bubble-sort') ?? topics[0];
    if (initial) await this.loadTopic(initial);
  }

  async loadTopic(topic: DsaTopic, input: Record<string, unknown> = topic.sample): Promise<void> {
    const requestId = ++this.requestId;
    this.stop();
    this.activeTopic.set(topic);
    this.index.set(0);
    this.steps.set([]);
    const result = await runTopicWithFallback(topic, input);
    if (requestId !== this.requestId) return;
    this.steps.set(result.steps);
    this.source.set(result.source);
  }

  play(): void {
    if (this.playing() || this.steps().length === 0) return;
    if (this.complete()) this.index.set(0);
    this.playing.set(true);
    this.schedule();
  }

  pause(): void { this.stop(); }

  toggle(): void { this.playing() ? this.pause() : this.play(); }

  next(): void {
    if (this.index() < this.steps().length - 1) this.index.update((value) => value + 1);
    else this.pause();
  }

  previous(): void { this.index.update((value) => Math.max(0, value - 1)); }

  seek(value: number): void {
    this.index.set(Math.max(0, Math.min(this.steps().length - 1, Math.round(value))));
  }

  reset(): void {
    this.pause();
    this.index.set(0);
  }

  setSpeed(value: number): void {
    this.speed.set(value);
    if (this.playing()) this.schedule();
  }

  private schedule(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (this.index() >= this.steps().length - 1) { this.pause(); return; }
      this.index.update((value) => value + 1);
    }, 900 / this.speed());
  }

  private stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = undefined;
    this.playing.set(false);
  }
}
