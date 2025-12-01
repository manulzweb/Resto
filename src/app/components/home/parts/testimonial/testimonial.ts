import { Component, AfterViewInit } from '@angular/core';

declare var $: any;

@Component({
    selector: 'app-testimonial',
    imports: [],
    template: `
<section id="gtco-testimonial" class="overlay bg-fixed section-padding"
            style="background-image: url(img/testi-bg.jpg);">
            <div class="container">
                <div class="section-content">
                    <div class="heading-section text-center">
                        <span class="subheading">
                            Testimony
                        </span>
                        <h2>
                            Happy Customer
                        </h2>
                    </div>
                    <div class="row">
                        <!-- Testimonial -->
                        <div class="testi-content testi-carousel owl-carousel">
                            <div class="testi-item">
                                <i class="testi-icon fa fa-3x fa-quote-left"></i>
                                <p class="testi-text">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
                                    officia deserunt mollit anim id est laborum.</p>
                                <p class="testi-author">John Doe</p>
                                <p class="testi-desc">CEO of <span>GetTemplates</span></p>
                            </div>
                            <div class="testi-item">
                                <i class="testi-icon fa fa-3x fa-quote-left"></i>
                                <p class="testi-text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci
                                    non doloribus ut, alias doloremque perspiciatis.</p>
                                <p class="testi-author">Mary Jane</p>
                                <p class="testi-desc">CTO of <span>Unidentity Inc</span></p>
                            </div>
                        </div>
                        <!-- End of Testimonial -->
                    </div>
                </div>
            </div>
        </section>
  `,
    styles: ``,
})
export class Testimonial implements AfterViewInit {
    ngAfterViewInit(): void {
        console.log('Testimonial ngAfterViewInit');

        const maxWait = 5000; // ms
        const intervalMs = 100; // poll interval
        let waited = 0;

        const tryInit = () => {
            try {
                if (typeof $ === 'undefined' || !($.fn && $.fn.owlCarousel)) {
                    return false;
                }

                const el = document.querySelector('.testi-carousel');
                if (!el) {
                    // DOM might not be ready yet
                    return false;
                }

                ($('.testi-carousel') as any).owlCarousel({
                    loop: true,
                    margin: 10,
                    autoplay: true,
                    nav: false,
                    dots: true,
                    dotSpeed: 1000,
                    items: 1
                });

                console.log('Testimonial OwlCarousel initialized');
                return true;
            } catch (e) {
                console.error('Error initializing Testimonial OwlCarousel', e);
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
                console.warn('Timed out waiting for jQuery/OwlCarousel or DOM for testi-carousel');
            }
        }, intervalMs);
    }
}
