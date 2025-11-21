import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { ProductListPage } from './product-list.page';

describe('ProductListPage', () => {
  let component: ProductListPage;
  let fixture: ComponentFixture<ProductListPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ProductListPage],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products on initialization', () => {
    expect(component.products).toBeDefined();
    expect(component.filteredProducts).toBeDefined();
  });

  it('should filter products by category', () => {
    component.products = [
      {
        id: 1,
        name: 'Test Product',
        price: 10,
        onSale: false,
        image: 'test.jpg',
        category: 'electronics',
        rating: 4,
        reviewCount: 10,
        inStock: true
      }
    ];
    
    component.selectedCategory = 'electronics';
    component.applyFilters();
    
    expect(component.filteredProducts.length).toBe(1);
  });

  it('should filter products by search term', () => {
    component.products = [
      {
        id: 1,
        name: 'Wireless Headphones',
        price: 10,
        onSale: false,
        image: 'test.jpg',
        category: 'electronics',
        rating: 4,
        reviewCount: 10,
        inStock: true
      }
    ];
    
    component.searchTerm = 'wireless';
    component.applyFilters();
    
    expect(component.filteredProducts.length).toBe(1);
  });

  it('should add product to cart', () => {
    const testProduct = {
      id: 1,
      name: 'Test Product',
      price: 10,
      onSale: false,
      image: 'test.jpg',
      category: 'electronics',
      rating: 4,
      reviewCount: 10,
      inStock: true
    };
    
    const initialCount = component.cartItemCount;
    component.addToCart(testProduct);
    
    expect(component.cartItemCount).toBe(initialCount + 1);
  });
});