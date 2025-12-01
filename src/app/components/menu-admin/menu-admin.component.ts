import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuItem, MenuCategory } from '../../models/menu-item.model';
import { MenuService } from '../../services/menu.service';

@Component({
    selector: 'app-menu-admin',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './menu-admin.component.html',
    styleUrls: ['./menu-admin.component.css']
})
export class MenuAdminComponent implements OnInit {
    menuItems: MenuItem[] = [];
    filteredItems: MenuItem[] = [];
    categories = Object.values(MenuCategory);
    selectedCategory: MenuCategory = MenuCategory.BREAKFAST;

    // Form state
    showForm = false;
    isEditMode = false;
    currentItem: MenuItem | null = null;

    // Form fields
    formData = {
        name: '',
        description: '',
        price: 0,
        category: MenuCategory.BREAKFAST,
        imageUrl: '/img/breakfast-1.jpg'
    };

    constructor(private menuService: MenuService) { }

    ngOnInit(): void {
        this.loadItems();
        this.filterByCategory(this.selectedCategory);
    }

    loadItems(): void {
        this.menuItems = this.menuService.getAllItems();
    }

    filterByCategory(category: MenuCategory): void {
        this.selectedCategory = category;
        this.filteredItems = this.menuService.getItemsByCategory(category);
    }

    openAddForm(): void {
        this.showForm = true;
        this.isEditMode = false;
        this.currentItem = null;
        this.resetForm();
    }

    openEditForm(item: MenuItem): void {
        this.showForm = true;
        this.isEditMode = true;
        this.currentItem = item;
        this.formData = {
            name: item.name,
            description: item.description,
            price: item.price,
            category: item.category,
            imageUrl: item.imageUrl
        };
    }

    closeForm(): void {
        this.showForm = false;
        this.resetForm();
    }

    resetForm(): void {
        this.formData = {
            name: '',
            description: '',
            price: 0,
            category: this.selectedCategory,
            imageUrl: '/img/breakfast-1.jpg'
        };
    }

    saveItem(): void {
        if (this.isEditMode && this.currentItem) {
            // Update existing item
            this.menuService.updateItem(this.currentItem.id, this.formData);
        } else {
            // Add new item
            this.menuService.addItem(this.formData);
        }

        this.loadItems();
        this.filterByCategory(this.selectedCategory);
        this.closeForm();
    }

    deleteItem(id: string): void {
        if (confirm('¿Estás seguro de que quieres eliminar este item?')) {
            this.menuService.deleteItem(id);
            this.loadItems();
            this.filterByCategory(this.selectedCategory);
        }
    }

    isFormValid(): boolean {
        return this.formData.name.trim() !== '' &&
            this.formData.description.trim() !== '' &&
            this.formData.price > 0;
    }
}
