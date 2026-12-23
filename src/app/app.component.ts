import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Project, socialLinkes, WebBredcrumb } from './core/meta-data/meta-data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly document = inject(DOCUMENT);
  readonly isLight = signal(this.document.documentElement.dataset['theme'] === 'light');
  readonly profileLinks = WebBredcrumb.filter((link) => link.name !== 'Home');
  readonly socialLinks = socialLinkes;
  readonly projects = Project;

  toggleTheme(): void {
    this.isLight.update((light) => !light);
    this.document.documentElement.dataset['theme'] = this.isLight() ? 'light' : 'dark';
    localStorage.setItem('a2z-theme', this.isLight() ? 'light' : 'dark');
  }
}
