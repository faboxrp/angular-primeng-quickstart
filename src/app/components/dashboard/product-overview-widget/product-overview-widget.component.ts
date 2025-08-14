import { Component, computed, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { RatingModule } from 'primeng/rating';
import { LayoutService } from '../../../service/layout.service';

interface Product {
  name: string;
  category: string;
  price: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

@Component({
  selector: 'app-product-overview-widget',
  imports: [
    CommonModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    FormsModule,
    TableModule,
    TagModule,
    RatingModule,
  ],
  template: `
    <div class="products-header">
      <span class="products-title">Products Overview</span>
      <p-iconfield class="search-field">
        <p-inputicon class="pi pi-search" />
        <input
          pInputText
          [ngModel]="searchQuery()"
          (ngModelChange)="searchQuery.set($event); searchProducts()"
          placeholder="Search products..."
          class="products-search"
        />
      </p-iconfield>
    </div>
    <div class="products-table-container">
      <p-table
        [value]="filteredProducts()"
        selectionMode="single"
        [selection]="selectedProduct()"
        (selectionChange)="selectedProduct.set($event)"
        [loading]="loading()"
        [rows]="5"
        styleClass="products-table"
        [class.p-dark]="isDarkMode()"
      >
        <ng-template #header>
          <tr>
            <th pSortableColumn="name">Name <p-sortIcon field="name" /></th>
            <th pSortableColumn="category">Category <p-sortIcon field="category" /></th>

            <th pSortableColumn="price">Price <p-sortIcon field="price" /></th>
            <th pSortableColumn="status">Status <p-sortIcon field="status" /></th>
          </tr>
        </ng-template>
        <ng-template #body let-product>
          <tr>
            <td>{{ product.name }}</td>
            <td>{{ product.category }}</td>
            <td>{{ product.price }}</td>
            <td>
              <p-tag
                [severity]="
                  product.status === 'In Stock'
                    ? 'success'
                    : product.status === 'Low Stock'
                      ? 'warn'
                      : 'danger'
                "
              >
                {{ product.status }}
              </p-tag>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'layout-card',
  },
  styles: `
    :host ::ng-deep {
      .p-datatable-mask {
        backdrop-filter: blur(4px) !important;
        background-color: color-mix(in srgb, var(--p-surface-0), transparent 80%) !important;
      }
      .p-dark .p-datatable-mask {
        background-color: color-mix(in srgb, var(--p-surface-900), transparent 80%) !important;
      }

      .p-datatable-loading-icon {
        color: var(--p-primary-500) !important;
      }
    }
  `,
})
export class ProductOverviewWidgetComponent {
  private readonly layoutService = inject(LayoutService);

  isDarkMode = computed(() => this.layoutService.appState().darkMode);

  selectedProduct = signal<Product | null>(null);
  searchQuery = signal('');
  loading = signal(false);

  readonly products: Product[] = [
    {
      name: 'Laptop Pro',
      category: 'Electronics',
      price: 2499,
      status: 'In Stock',
    },
    {
      name: 'Wireless Mouse',
      category: 'Accessories',
      price: 49,
      status: 'Low Stock',
    },
    {
      name: 'Monitor 4K',
      category: 'Electronics',
      price: 699,
      status: 'Out of Stock',
    },
    {
      name: 'Keyboard',
      category: 'Accessories',
      price: 149,
      status: 'In Stock',
    },
  ];

  filteredProducts = signal<Product[]>([...this.products]);


  searchProducts = (): void => {
    this.loading.set(true);
    const query = this.searchQuery().toLowerCase();
    const filtered = this.products.filter(
      product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.status.toLowerCase().includes(query)
    );
    this.filteredProducts.set(filtered);
    setTimeout(() => {
      this.loading.set(false);
    }, 300);
  };
}
