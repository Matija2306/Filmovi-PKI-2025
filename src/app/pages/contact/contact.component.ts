import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../core/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  imports:[FormsModule, CommonModule]
})
export class ContactComponent {
  phone: string = '';
  message: string = '';

  constructor(private http: HttpClient, private authService: AuthService) {}

  onSubmit(): void {
    const token = this.authService.getToken(); // assuming this method returns your token string
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const payload = {
      phone: this.phone,
      message: this.message
    };

    this.http.post('http://localhost:5000/contact', payload, { headers }).subscribe({
      next: (response) => {
        console.log('Message sent successfully', response);
        alert('Thank you for contacting us!');
        this.phone = '';
        this.message = '';
      },
      error: (err) => {
        console.error('Failed to send message', err);
        alert('Failed to send your message. Please try again later.');
      }
    });
  }
}
