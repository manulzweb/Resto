import { Component, AfterViewInit } from '@angular/core';

declare var $: any;

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  template: `
<div class="hero">
            <div class="container">
                <div class="row d-flex align-items-center">
                    <div class="col-lg-6 hero-left">
                        <h1 class="display-4 mb-5">We Love <br>Delicious Foods!</h1>
                        <div class="mb-2">
                            <a class="btn btn-primary btn-shadow btn-lg" href="#" role="button">Explore Menu</a>
                            <a class="btn btn-icon btn-lg" href="https://player.vimeo.com/video/33110953"
                                data-featherlight="iframe" data-featherlight-iframe-allowfullscreen="true">
                                <span class="lnr lnr-film-play"></span>
                                Play Video
                            </a>
                        </div>

                        <ul class="hero-info list-unstyled d-flex text-center mb-0">
                            <li class="border-right">
                                <span class="lnr lnr-rocket"></span>
                                <h5>
                                    Fast Delivery
                                </h5>
                            </li>
                            <li class="border-right">
                                <span class="lnr lnr-leaf"></span>
                                <h5>
                                    Fresh Food
                                </h5>
                            </li>
                            <li class="">
                                <span class="lnr lnr-bubble"></span>
                                <h5>
                                    24/7 Support
                                </h5>
                            </li>
                        </ul>

                    </div>
                    <div class="col-lg-6 hero-right">
                      <div class="owl-carousel owl-theme hero-carousel">
                        <div class="item">
                          <img class="img-fluid" src="/img/hero-1.jpg" alt="">
                        </div>
                        <div class="item">
                          <img class="img-fluid" src="/img/hero-2.jpg" alt="">
                        </div>
                        <div class="item">
                          <img class="img-fluid" src="/img/hero-3.jpg" alt="">
                        </div>
                      </div>
                    </div>
                </div>
            </div>
  `,
  styles: ``,
})
export class Hero implements AfterViewInit {
  ngAfterViewInit(): void {
    console.log('Hero ngAfterViewInit');

    const maxWait = 5000; // ms
    const intervalMs = 100; // poll interval
    let waited = 0;

    const tryInit = () => {
      try {
        if (typeof $ === 'undefined' || !($.fn && $.fn.owlCarousel)) {
          return false;
        }

        const el = document.querySelector('.hero-carousel');
        if (!el) {
          // DOM might not be ready yet
          return false;
        }

        ($('.hero-carousel') as any).owlCarousel({
          loop: true,
          margin: 10,
          nav: true,
          navText: ['<i class="lnr lnr-chevron-left"></i>', '<i class="lnr lnr-chevron-right"></i>'],
          dots: false,
          responsive: { 0: { items: 1 }, 600: { items: 1 } },
          autoplay: true,
          autoplayTimeout: 3000,
        });

        console.log('OwlCarousel initialized');
        return true;
      } catch (e) {
        console.error('Error initializing OwlCarousel', e);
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
        console.warn('Timed out waiting for jQuery/OwlCarousel or DOM for hero-carousel');
      }
    }, intervalMs);
  }
}
