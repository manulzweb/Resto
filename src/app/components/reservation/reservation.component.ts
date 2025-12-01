import { Component } from '@angular/core';
import { Reservation } from '../home/parts/reservation/reservation';

@Component({
  selector: 'app-reservation-page',
  standalone: true,
  imports: [Reservation],
  template: `
    <app-reservation></app-reservation>
  `
})
export class ReservationComponent { }
