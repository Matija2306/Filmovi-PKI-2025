import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchCart();
  }

  get totalCost(): number {
    return this.cartItems.reduce((sum, item) => sum + item.price, 0);
  }

  getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  }

  fetchCart() {
    this.http.get<any[]>('http://localhost:5000/cart', { headers: this.getAuthHeaders() })
      .subscribe({
        next: data => this.cartItems = data,
        error: err => console.error('Failed to fetch cart:', err)
      });
  }

  removeItem(item: any) {
  console.log('Removing item:', item.name); 
  this.http.post('http://localhost:5000/cart/remove', { name: item.name }, {
    headers: this.getAuthHeaders()
  }).subscribe({
    next: () => {
      this.cartItems = this.cartItems.filter(i => i.name !== item.name);
      this.fetchCart();
    },
    error: err => console.error('Failed to remove item:', err)
  });
}

  checkout() {
    this.http.post('http://localhost:5000/cart/pay', {}, { headers: this.getAuthHeaders() })
      .subscribe({
        next: () => {
          alert('Payment successful. Movies reserved!');
          this.fetchCart(); // Refresh the cart to show it's now empty
        },
        error: err => console.error('Payment failed:', err)
      });
  }
  updateTotal(item: any) {
    item.total = item.quantity * item.price;
  }

}
