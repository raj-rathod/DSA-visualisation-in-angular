import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'a2z-completed-chapters';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  readonly completed = signal<string[]>(this.readProgress());

  isComplete(chapter: string): boolean { return this.completed().includes(chapter); }

  toggle(chapter: string): void {
    const next = this.isComplete(chapter)
      ? this.completed().filter((item) => item !== chapter)
      : [...this.completed(), chapter];
    this.completed.set(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  private readProgress(): string[] {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(stored) ? stored.filter((item): item is string => typeof item === 'string') : [];
    } catch {
      return [];
    }
  }
}
