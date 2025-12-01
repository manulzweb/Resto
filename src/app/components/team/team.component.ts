import { Component } from '@angular/core';
import { Team } from '../home/parts/team/team';

@Component({
  selector: 'app-team-page',
  standalone: true,
  imports: [Team],
  template: `
    <app-team></app-team>
  `
})
export class TeamComponent { }
