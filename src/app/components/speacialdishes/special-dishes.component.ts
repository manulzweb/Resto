import { Component } from '@angular/core';
import { Specialdishes } from '../home/parts/specialdishes/specialdishes';
@Component({
  selector: 'app-special-dishes',
  standalone: true,
  imports: [Specialdishes],
  template: `
  <app-specialdishes></app-specialdishes>
  `
})
export class SpecialDishesComponent { }
