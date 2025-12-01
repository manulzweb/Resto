import { Component, signal, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { Footer } from './components/footer/footer';

declare var $: any;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements AfterViewInit {
  protected readonly title = signal('RestoAngular');

  ngAfterViewInit(): void {
    console.log('App ngAfterViewInit - initializing sidenav and search');

    // Wait for jQuery to be available
    const maxWait = 5000;
    const intervalMs = 100;
    let waited = 0;

    const tryInit = () => {
      try {
        if (typeof $ === 'undefined') {
          return false;
        }

        // Initialize sidenav
        const sideNavOpen = document.getElementById('side-nav-open');
        const sideNavClose = document.getElementById('side-nav-close');
        const sideNav = document.getElementById('side-nav');
        const canvasOverlay = document.getElementById('canvas-overlay');

        // Initialize search elements
        const sideSearchOpen = document.getElementById('side-search-open');
        const sideSearchClose = document.getElementById('side-search-close');
        const sideSearch = document.getElementById('side-search');

        if (sideNavOpen && sideNavClose && sideNav && canvasOverlay) {
          sideNavOpen.addEventListener('click', (e) => {
            e.preventDefault();
            sideNav.classList.add('side-nav-open');
            canvasOverlay.classList.add('canvas-overlay-open');
          });

          sideNavClose.addEventListener('click', (e) => {
            e.preventDefault();
            sideNav.classList.remove('side-nav-open');
            canvasOverlay.classList.remove('canvas-overlay-open');
          });

          canvasOverlay.addEventListener('click', () => {
            sideNav.classList.remove('side-nav-open');
            canvasOverlay.classList.remove('canvas-overlay-open');
            if (sideSearch) {
              sideSearch.classList.remove('side-search-open');
            }
          });
        }

        if (sideSearchOpen && sideSearchClose && sideSearch && canvasOverlay) {
          sideSearchOpen.addEventListener('click', (e) => {
            e.preventDefault();
            sideSearch.classList.add('side-search-open');
            canvasOverlay.classList.add('canvas-overlay-open');
          });

          sideSearchClose.addEventListener('click', (e) => {
            e.preventDefault();
            sideSearch.classList.remove('side-search-open');
            canvasOverlay.classList.remove('canvas-overlay-open');
          });
        }

        console.log('Sidenav and search initialized');
        return true;
      } catch (e) {
        console.error('Error initializing sidenav/search', e);
        return false;
      }
    };

    const timer = setInterval(() => {
      if (tryInit()) {
        clearInterval(timer);
        return;
      }
      waited += intervalMs;
      if (waited >= maxWait) {
        clearInterval(timer);
        console.warn('Timed out waiting for DOM elements for sidenav/search');
      }
    }, intervalMs);
  }
}
