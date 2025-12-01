import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WelcomeToComponent } from './parts/welcome-to/welcome-to';
import { Hero } from './parts/hero/hero';
import { Specialdishes } from './parts/specialdishes/specialdishes';
import { Menu } from './parts/menu/menu';
import { Reservation } from './parts/reservation/reservation';
import { Testimonial } from './parts/testimonial/testimonial';
import { Team } from './parts/team/team';

declare var $: any;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, WelcomeToComponent, Hero, Specialdishes, Menu, Reservation, Testimonial, Team],
  template: `
    <!-- Hero Section -->
    <app-hero></app-hero>
    <!-- Welcome To Section -->
    <app-welcome-to></app-welcome-to>
    <!-- Special Dishes Section -->
    <app-specialdishes></app-specialdishes>
    <!-- End of Special Dishes Section --> <!-- Menu Section -->
    <app-menu></app-menu>
    <!-- End of menu Section --> <!-- Testimonial Section-->
    <app-testimonial></app-testimonial>
    <!-- End of Testimonial Section--> <!-- Team Section -->
    <app-team></app-team>
    <!-- End of Team Section --> <!-- Reservation Section -->
    <app-reservation></app-reservation>
    <!-- End of Reservation Section -->
  `,
  styles: [`
  `]
})
export class HomeComponent {

}
