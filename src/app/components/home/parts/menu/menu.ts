import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../../../services/menu.service';
import { MenuItem, MenuCategory } from '../../../../models/menu-item.model';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule],
    template: `
<section id="gtco-menu" class="section-padding">
            <div class="container">
                <div class="section-content">
                    <div class="row mb-5">
                        <div class="col-md-12">
                            <div class="heading-section text-center">
                                <span class="subheading">
                                    Specialties
                                </span>
                                <h2>
                                    Our Menu
                                </h2>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <!-- Breakfast -->
                        <div class="col-lg-4 menu-wrap" *ngIf="breakfastItems.length > 0">
                            <div class="heading-menu">
                                <h3 class="text-center mb-5">Breakfast</h3>
                            </div>
                            <div class="menus d-flex align-items-center" *ngFor="let item of breakfastItems">
                                <div class="menu-img rounded-circle">
                                    <img class="img-fluid" [src]="item.imageUrl" [alt]="item.name">
                                </div>
                                <div class="text-wrap">
                                    <div class="row align-items-start">
                                        <div class="col-8">
                                            <h4>{{ item.name }}</h4>
                                        </div>
                                        <div class="col-4">
                                            <h4 class="text-muted menu-price">\${{ item.price.toFixed(2) }}</h4>
                                        </div>
                                    </div>
                                    <p>{{ item.description }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Lunch -->
                        <div class="col-lg-4 menu-wrap" *ngIf="lunchItems.length > 0">
                            <div class="heading-menu">
                                <h3 class="text-center mb-5">Lunch</h3>
                            </div>
                            <div class="menus d-flex align-items-center" *ngFor="let item of lunchItems">
                                <div class="menu-img rounded-circle">
                                    <img class="img-fluid" [src]="item.imageUrl" [alt]="item.name">
                                </div>
                                <div class="text-wrap">
                                    <div class="row align-items-start">
                                        <div class="col-8">
                                            <h4>{{ item.name }}</h4>
                                        </div>
                                        <div class="col-4">
                                            <h4 class="text-muted menu-price">\${{ item.price.toFixed(2) }}</h4>
                                        </div>
                                    </div>
                                    <p>{{ item.description }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Dinner -->
                        <div class="col-lg-4 menu-wrap" *ngIf="dinnerItems.length > 0">
                            <div class="heading-menu">
                                <h3 class="text-center mb-5">Dinner</h3>
                            </div>
                            <div class="menus d-flex align-items-center" *ngFor="let item of dinnerItems">
                                <div class="menu-img rounded-circle">
                                    <img class="img-fluid" [src]="item.imageUrl" [alt]="item.name">
                                </div>
                                <div class="text-wrap">
                                    <div class="row align-items-start">
                                        <div class="col-8">
                                            <h4>{{ item.name }}</h4>
                                        </div>
                                        <div class="col-4">
                                            <h4 class="text-muted menu-price">\${{ item.price.toFixed(2) }}</h4>
                                        </div>
                                    </div>
                                    <p>{{ item.description }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Desserts -->
                        <div class="col-lg-4 menu-wrap" *ngIf="dessertItems.length > 0">
                            <div class="heading-menu">
                                <h3 class="text-center mb-5">Desserts</h3>
                            </div>
                            <div class="menus d-flex align-items-center" *ngFor="let item of dessertItems">
                                <div class="menu-img rounded-circle">
                                    <img class="img-fluid" [src]="item.imageUrl" [alt]="item.name">
                                </div>
                                <div class="text-wrap">
                                    <div class="row align-items-start">
                                        <div class="col-8">
                                            <h4>{{ item.name }}</h4>
                                        </div>
                                        <div class="col-4">
                                            <h4 class="text-muted menu-price">\${{ item.price.toFixed(2) }}</h4>
                                        </div>
                                    </div>
                                    <p>{{ item.description }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
  `,
    styles: ``,
})
export class Menu implements OnInit {
    breakfastItems: MenuItem[] = [];
    lunchItems: MenuItem[] = [];
    dinnerItems: MenuItem[] = [];
    dessertItems: MenuItem[] = [];

    constructor(private menuService: MenuService) { }

    ngOnInit(): void {
        this.loadMenuItems();
    }

    loadMenuItems(): void {
        this.breakfastItems = this.menuService.getItemsByCategory(MenuCategory.BREAKFAST);
        this.lunchItems = this.menuService.getItemsByCategory(MenuCategory.LUNCH);
        this.dinnerItems = this.menuService.getItemsByCategory(MenuCategory.DINNER);
        this.dessertItems = this.menuService.getItemsByCategory(MenuCategory.DESSERTS);
    }
}
