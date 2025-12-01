import { Component } from '@angular/core';
import { Menu } from '../home/parts/menu/menu';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [Menu],
  template: `
    <app-menu></app-menu>
  `
})
export class MenuComponent { }
