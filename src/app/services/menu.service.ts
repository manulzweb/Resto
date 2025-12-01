import { Injectable } from '@angular/core';
import { MenuItem, MenuCategory } from '../models/menu-item.model';
import { LocalStorageService } from './local-storage.service';

@Injectable({
    providedIn: 'root'
})
export class MenuService {
    private readonly STORAGE_KEY = 'restaurant_menu_items';

    constructor(private localStorageService: LocalStorageService) {
        this.initializeDefaultData();
    }

    /**
     * Initialize with default data if localStorage is empty
     */
    private initializeDefaultData(): void {
        if (!this.localStorageService.hasItem(this.STORAGE_KEY)) {
            const defaultItems: MenuItem[] = [
                {
                    id: this.generateId(),
                    name: 'Egg Sandwich',
                    description: 'Fresh eggs with bacon and cheese',
                    price: 12.99,
                    category: MenuCategory.BREAKFAST,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Pancakes',
                    description: 'Fluffy pancakes with maple syrup',
                    price: 10.99,
                    category: MenuCategory.BREAKFAST,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'French Toast',
                    description: 'Classic french toast with berries',
                    price: 11.99,
                    category: MenuCategory.BREAKFAST,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Grilled Chicken',
                    description: 'Tender grilled chicken with vegetables',
                    price: 18.99,
                    category: MenuCategory.LUNCH,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Caesar Salad',
                    description: 'Fresh romaine with caesar dressing',
                    price: 14.99,
                    category: MenuCategory.LUNCH,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Pasta Carbonara',
                    description: 'Creamy pasta with bacon',
                    price: 16.99,
                    category: MenuCategory.LUNCH,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Ribeye Steak',
                    description: 'Premium ribeye with mashed potatoes',
                    price: 32.99,
                    category: MenuCategory.DINNER,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Salmon Fillet',
                    description: 'Grilled salmon with asparagus',
                    price: 28.99,
                    category: MenuCategory.DINNER,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Lobster Tail',
                    description: 'Fresh lobster tail with butter',
                    price: 42.99,
                    category: MenuCategory.DINNER,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Chocolate Cake',
                    description: 'Rich chocolate layer cake',
                    price: 8.99,
                    category: MenuCategory.DESSERTS,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Tiramisu',
                    description: 'Classic Italian tiramisu',
                    price: 9.99,
                    category: MenuCategory.DESSERTS,
                    imageUrl: '/img/breakfast-1.jpg'
                },
                {
                    id: this.generateId(),
                    name: 'Ice Cream Sundae',
                    description: 'Vanilla ice cream with toppings',
                    price: 7.99,
                    category: MenuCategory.DESSERTS,
                    imageUrl: '/img/breakfast-1.jpg'
                }
            ];
            this.localStorageService.setItem(this.STORAGE_KEY, defaultItems);
        }
    }

    /**
     * Generate unique ID
     */
    private generateId(): string {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    /**
     * Get all menu items
     */
    getAllItems(): MenuItem[] {
        return this.localStorageService.getItem<MenuItem[]>(this.STORAGE_KEY) || [];
    }

    /**
     * Get menu item by ID
     */
    getItemById(id: string): MenuItem | undefined {
        const items = this.getAllItems();
        return items.find(item => item.id === id);
    }

    /**
     * Get menu items by category
     */
    getItemsByCategory(category: MenuCategory): MenuItem[] {
        const items = this.getAllItems();
        return items.filter(item => item.category === category);
    }

    /**
     * Add new menu item
     */
    addItem(item: Omit<MenuItem, 'id'>): MenuItem {
        const items = this.getAllItems();
        const newItem: MenuItem = {
            ...item,
            id: this.generateId()
        };
        items.push(newItem);
        this.localStorageService.setItem(this.STORAGE_KEY, items);
        return newItem;
    }

    /**
     * Update existing menu item
     */
    updateItem(id: string, updatedItem: Partial<MenuItem>): MenuItem | null {
        const items = this.getAllItems();
        const index = items.findIndex(item => item.id === id);

        if (index === -1) {
            return null;
        }

        items[index] = { ...items[index], ...updatedItem, id };
        this.localStorageService.setItem(this.STORAGE_KEY, items);
        return items[index];
    }

    /**
     * Delete menu item
     */
    deleteItem(id: string): boolean {
        const items = this.getAllItems();
        const filteredItems = items.filter(item => item.id !== id);

        if (filteredItems.length === items.length) {
            return false; // Item not found
        }

        this.localStorageService.setItem(this.STORAGE_KEY, filteredItems);
        return true;
    }

    /**
     * Get all categories
     */
    getCategories(): MenuCategory[] {
        return Object.values(MenuCategory);
    }
}
