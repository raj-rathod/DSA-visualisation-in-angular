import { Routes } from '@angular/router';
import { HomePageComponent } from './layout/home-page.component';
import { StudioPageComponent } from './layout/studio-page.component';
import { TopicDefinitionPageComponent } from './layout/topic-definition-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'A2Z DSA — Interactive algorithm visualizer' },
  { path: 'studio', component: StudioPageComponent, title: 'Visualizer studio — A2Z DSA' },
  { path: 'studio/:topic', component: StudioPageComponent, title: 'Visualizer studio — A2Z DSA' },
  { path: 'studio/:topic/:problem', component: StudioPageComponent, title: 'Visualizer studio — A2Z DSA' },
  { path: 'learn/:topic', component: TopicDefinitionPageComponent, title: 'Topic guide — A2Z DSA' },
  { path: '**', redirectTo: '' },
];
