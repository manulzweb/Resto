import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-page-frame',
  standalone: true,
  template: `
    <style> :host { display:block; height:100%; }</style>
    <iframe [src]="src" style="width:100%;height:100vh;border:0;"></iframe>
  `
})
export class PageFrameComponent {
  src: SafeResourceUrl;
  constructor(route: ActivatedRoute, sanitizer: DomSanitizer) {
    const page = route.snapshot.data['page'] || 'index.html';
    // serve file from / (public folder)
    this.src = sanitizer.bypassSecurityTrustResourceUrl('/' + page);
  }
}
