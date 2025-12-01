import { Component } from '@angular/core';
import { WelcomeToComponent } from '../home/parts/welcome-to/welcome-to';
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [WelcomeToComponent],
  template: `
    <app-welcome-to></app-welcome-to>
  `
})
export class AboutComponent { }
