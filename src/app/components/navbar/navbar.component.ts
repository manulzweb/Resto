import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav id="navbar-header" class="navbar navbar-expand-lg">
      <div class="container">
        <a class="navbar-brand navbar-brand-center d-flex align-items-center p-0 only-mobile" routerLink="/">
          <img src="/img/logo.png" alt="">
        </a>
        <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent">
          <span class="lnr lnr-menu"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-between" id="navbarSupportedContent">
          <ul class="navbar-nav d-flex justify-content-between">
            <li class="nav-item only-desktop">
              <a class="nav-link" id="side-nav-open" href="#">
                <span class="lnr lnr-menu"></span>
              </a>
            </li>
            <div class="d-flex flex-lg-row flex-column">
              <li class="nav-item">
                <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/about" routerLinkActive="active">About</a>
              </li>
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                  Special Dishes
                </a>
                <div class="dropdown-menu" aria-labelledby="navbarDropdown">
                  <a class="dropdown-item" routerLink="/special-dishes">Beef Steak Sauce</a>
                  <a class="dropdown-item" routerLink="/special-dishes">Salmon Zucchini</a>
                </div>
              </li>
            </div>
          </ul>
          <a class="navbar-brand navbar-brand-center d-flex align-items-center only-desktop" href="#">
            <img src="/img/logo.png" alt="">
          </a>
          <ul class="navbar-nav d-flex justify-content-between">
            <div class="d-flex flex-lg-row flex-column">
              <li class="nav-item">
                <a class="nav-link" routerLink="/menu" routerLinkActive="active">Menu</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/team" routerLinkActive="active">Team</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/reservation" routerLinkActive="active">Reservation</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/admin/menu" routerLinkActive="active">Admin</a>
              </li>
            </div>
            <li class="nav-item">
              <a id="side-search-open" class="nav-link" href="#">
                <span class="lnr lnr-magnifier"></span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent { }
