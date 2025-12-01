import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { MenuComponent } from './components/menu/menu.component';
import { TeamComponent } from './components/team/team.component';
import { ReservationComponent } from './components/reservation/reservation.component';
import { SpecialDishesComponent } from './components/speacialdishes/special-dishes.component';
import { MenuAdminComponent } from './components/menu-admin/menu-admin.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'about', component: AboutComponent },
	{ path: 'menu', component: MenuComponent },
	{ path: 'team', component: TeamComponent },
	{ path: 'reservation', component: ReservationComponent },
	{ path: 'special-dishes', component: SpecialDishesComponent },
	{ path: 'admin/menu', component: MenuAdminComponent },
	{ path: '**', redirectTo: '' }
];
