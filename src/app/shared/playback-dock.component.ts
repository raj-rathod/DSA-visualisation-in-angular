import { ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DsaPlaybackService } from '../core/dsa-playback.service';

@Component({
  selector: 'app-playback-dock',
  standalone: true,
  imports: [DecimalPipe, FormsModule],
  template: `
    <section class="dock" aria-label="Trace playback controls">
      <div class="dock-controls">
        <button class="icon-button reset" title="Reset (Home)" aria-label="Reset" (click)="playback.reset()">↺</button>
        <button class="icon-button" title="Previous step (Left arrow)" aria-label="Previous step" (click)="playback.previous()" [disabled]="playback.index() === 0">‹</button>
        <button class="play-button" [attr.aria-label]="playback.playing() ? 'Pause' : 'Play'" (click)="playback.toggle()">
          <span>{{ playback.playing() ? 'Ⅱ' : '▶' }}</span>
        </button>
        <button class="icon-button" title="Next step (Right arrow)" aria-label="Next step" (click)="playback.next()" [disabled]="playback.complete()">›</button>
        <label class="speed-control"><span>Speed</span><select [ngModel]="playback.speed()" (ngModelChange)="playback.setSpeed($event)">
          <option [ngValue]="0.5">0.5×</option><option [ngValue]="1">1×</option><option [ngValue]="2">2×</option><option [ngValue]="4">4×</option>
        </select></label>
      </div>
      <div class="scrubber-row">
        <span class="step-count mono">{{ (playback.index() + 1) | number:'2.0' }}</span>
        <input type="range" min="0" [max]="Math.max(0, playback.steps().length - 1)" [value]="playback.index()" (input)="seek($event)" aria-label="Trace position">
        <span class="step-count mono">{{ playback.steps().length | number:'2.0' }}</span>
      </div>
      <div class="dock-hint"><span><kbd>Space</kbd> play / pause</span><span><kbd>←</kbd><kbd>→</kbd> step</span></div>
    </section>
  `,
  styles: [`
    :host { display:block; }
    .dock { padding:15px 18px 12px; border:1px solid var(--line); border-radius:12px; background:var(--surface); }
    .dock-controls { display:flex; align-items:center; justify-content:center; gap:12px; }
    .dock .icon-button { width:34px; height:34px; font-size:20px; }
    .dock .reset { font-size:17px; margin-right:8px; }
    .play-button { width:42px; height:42px; display:grid; place-items:center; color:#061218; border:0; border-radius:50%; background:var(--cyan); cursor:pointer; transition:transform .18s ease; }
    .play-button:hover { transform:scale(1.06); }.play-button span { font-size:15px; }
    .speed-control { display:flex; align-items:center; gap:7px; margin-left:17px; color:var(--muted); font-size:10px; }
    select { color:var(--text); border:1px solid var(--line); border-radius:6px; background:var(--surface-raised); padding:6px 7px; font:10px var(--mono); }
    .scrubber-row { display:flex; align-items:center; gap:12px; margin-top:18px; }
    input[type=range] { width:100%; accent-color:var(--cyan); cursor:pointer; height:3px; }
    .step-count { min-width:19px; color:var(--muted); font-size:9px; text-align:center; }
    .dock-hint { display:flex; justify-content:center; gap:18px; margin-top:12px; color:var(--quiet); font-size:9px; }
    kbd { display:inline-block; margin-right:3px; min-width:17px; text-align:center; padding:2px 4px; color:var(--muted); background:var(--surface-raised); border:1px solid var(--line); border-radius:4px; font:9px var(--mono); }
    @media(max-width:430px) { .dock-controls { gap:7px; }.speed-control { margin-left:6px; }.dock-hint { gap:10px; } }
    .speed-control,.speed-control select,.dock-hint,.step-count { font-size:12px; }
    kbd { font-size:11px; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaybackDockComponent {
  readonly playback = inject(DsaPlaybackService);
  readonly Math = Math;

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) return;
    if (event.code === 'Space') { event.preventDefault(); this.playback.toggle(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); this.playback.previous(); }
    if (event.key === 'ArrowRight') { event.preventDefault(); this.playback.next(); }
    if (event.key === 'Home') this.playback.reset();
  }

  seek(event: Event): void {
    this.playback.seek(Number((event.target as HTMLInputElement).value));
  }
}
