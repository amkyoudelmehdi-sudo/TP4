import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { ProductService } from '../services/product';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  // null = les données ne sont pas encore arrivées
  products = signal<any>(null);

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products.set(data);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits :', err);
      },
    });
  }

  handleDelete(p: any): void {
    const conf = confirm('Voulez-vous vraiment supprimer ' + p.name + ' ?');
    if (conf) {
      this.productService.deleteProduct(p).subscribe({
        next: () => {
          this.getProducts(); // Rechargement de la liste après suppression
        },
        error: (err) => {
          console.error('Erreur de suppression :', err);
        },
      });
    }
  }
}
