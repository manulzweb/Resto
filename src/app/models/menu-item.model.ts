export enum MenuCategory {
    BREAKFAST = 'Breakfast',
    LUNCH = 'Lunch',
    DINNER = 'Dinner',
    DESSERTS = 'Desserts'
}

export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: MenuCategory;
    imageUrl: string;
}
