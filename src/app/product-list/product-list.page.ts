import { Component, OnInit } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  onSale: boolean;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
}

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
})
export class ProductListPage implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  cartItemCount: number = 0;
  loading: boolean = true;
  selectedCategory: string = 'all';
  searchTerm: string = '';

  constructor() {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    // Simulate API call delay
    setTimeout(() => {
      this.products = [
        {
          id: 1,
          name: 'Wireless Bluetooth Headphones',
          price: 79.99,
          originalPrice: 99.99,
          onSale: true,
          image: 'assets/images/headphones.jpg',
          category: 'electronics',
          rating: 4.5,
          reviewCount: 128,
          inStock: true
        },
        {
          id: 2,
          name: 'Organic Cotton T-Shirt',
          price: 24.99,
          onSale: false,
          image: 'assets/images/tshirt.jpg',
          category: 'clothing',
          rating: 4.2,
          reviewCount: 64,
          inStock: true
        },
        {
          id: 3,
          name: 'Stainless Steel Water Bottle',
          price: 29.99,
          onSale: true,
          image: 'assets/images/water-bottle.jpg',
          category: 'sports',
          rating: 4.7,
          reviewCount: 89,
          inStock: false
        },
        {
          id: 4,
          name: 'Ceramic Coffee Mug Set',
          price: 34.99,
          originalPrice: 39.99,
          onSale: true,
          image: 'assets/images/mugs.jpg',
          category: 'home',
          rating: 4.3,
          reviewCount: 42,
          inStock: true
        },
        {
          id: 5,
          name: 'Smart Fitness Watch',
          price: 199.99,
          onSale: false,
          image: 'assets/images/smartwatch.jpg',
          category: 'electronics',
          rating: 4.8,
          reviewCount: 256,
          inStock: true
        },
        {
          id: 6,
          name: 'Yoga Mat Premium',
          price: 45.99,
          onSale: false,
          image: 'assets/images/yoga-mat.jpg',
          category: 'sports',
          rating: 4.4,
          reviewCount: 73,
          inStock: true
        }
      ];
      
      this.filteredProducts = [...this.products];
      this.loading = false;
    }, 1500);
  }

  filterProducts(event: any) {
    this.searchTerm = event.target.value?.toLowerCase() || '';
    this.applyFilters();
  }

  onCategoryChange(event: any) {
    this.selectedCategory = event.detail.value;
    this.applyFilters();
  }

  applyFilters() {
    let filtered = [...this.products];

    // Apply category filter
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(product => 
        product.category === this.selectedCategory
      );
    }

    // Apply search filter
    if (this.searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(this.searchTerm) ||
        product.category.toLowerCase().includes(this.searchTerm)
      );
    }

    this.filteredProducts = filtered;
  }

  addToCart(product: Product) {
    if (!product.inStock) return;
    
    this.cartItemCount++;
    // Here you would typically add to a cart service
    console.log('Added to cart:', product.name);
    
    // Optional: Show a toast message
    this.showAddToCartMessage(product.name);
  }

  openCart() {
    // Navigate to cart page or open cart modal
    console.log('Open cart functionality');
  }

  private showAddToCartMessage(productName: string) {
    // You can implement a toast service here
    console.log(`${productName} added to cart!`);
  }
}