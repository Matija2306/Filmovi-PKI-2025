import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, HttpClientModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confPassword = '';
  acceptTerms = false;

  constructor(private http: HttpClient, private router: Router) {}

  onRegister() {
    if (this.password !== this.confPassword) {
      alert('Passwords do not match');
      return;
    }

    if (!this.acceptTerms) {
      alert('Please accept the terms');
      return;
    }

    const payload = {
      email: this.email,
      password: this.password
    };

    this.http.post<{ token: string }>('http://localhost:5000/register', payload).subscribe({
      next: (response) => {
        localStorage.setItem('token', response.token);
        this.router.navigate(['/movies']);
      },
      error: (err) => {
        alert(err.error?.error || 'Registration failed');
      }
    });
  }
}
