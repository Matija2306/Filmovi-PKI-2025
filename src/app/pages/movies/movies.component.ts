import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { FormsModule } from '@angular/forms';




interface Movie {
  name: string;
  description: string;
  genre: string;
  duration: number;
  status: string;
  price: number;
  show_times: string[]; // ISO string from backend
}

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.css'],
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule]
})
export class MoviesComponent implements OnInit, OnDestroy {


  public selectedMovie: Movie | null = null;
  showPopup = false;

  slides = [
    { image: 'assets/Films/f1.jpg' },
    { image: 'assets/Films/f2.jpg' },
    { image: 'assets/Films/f3.jpg' },
    { image: 'assets/Films/f4.jpg' },
    { image: 'assets/Films/f5.jpg' },
    { image: 'assets/Films/f6.jpg' },
    { image: 'assets/Films/f7.jpg' },
    { image: 'assets/Films/f8.jpg' },
    { image: 'assets/Films/f9.jpg' },
    { image: 'assets/Films/f10.jpg'},
  ];

  movies: Movie[] = [];
  slideIndex = 0;
  private autoSlideInterval: any;

  constructor(private http: HttpClient) {}
  

  ngOnInit(): void {
    this.fetchMovies();

    this.autoSlideInterval = setInterval(() => {
      this.nextSlide(1);
    }, 7000);
  }

  ngOnDestroy(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  fetchMovies(): void {
    this.http.get<Movie[]>('http://localhost:5000/movies')
      .pipe(
        catchError(error => {
          console.error('Failed to fetch movies:', error);
          return of([]);
        })
      )
      .subscribe(data => {
      this.allMovies = data;    // keep full dataset
      this.movies = [...this.allMovies]
      });
  }

  nextSlide(n: number): void {
    this.slideIndex = (this.slideIndex + n + this.slides.length) % this.slides.length;
  }

  setSlide(index: number): void {
    this.slideIndex = index;
  }

  onMovieClick(movie: Movie): void {
    console.log('Movie clicked:', movie);
  
  }
  openPopup(movie: Movie): void {
    this.selectedMovie = movie;
    this.showPopup = true;
    document.body.style.overflow = 'hidden';
  }
  reserve(): void {
  if (!this.selectedMovie) return;

  const token = localStorage.getItem('token');
  if (!token) {
    alert('You must be logged in to reserve a movie.');
    return;
  }

  const headers = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };

  const body = {
    movie_name: this.selectedMovie.name
  };

  this.http.post('http://localhost:5000/cart/add', body, { headers })
    .subscribe({
      next: (res: any) => {
        this.closePopup();
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        alert('Failed to reserve the movie. Please try again.');
      }
    });
}
getImageFileName(name: string): string {
  return name
    + '.jpg';
}



  closePopup(): void {
    this.selectedMovie = null;
    this.showPopup = false;
    document.body.style.overflow = ''; 
  }

sortField: string = '';
filterValue: string = '';
allMovies: Movie[] = [];
filteredOptions: string[] = [];

// Determine if the field is text-based
isTextField(field: string): boolean {
  return field === 'name' || field === 'genre';
}

// Called when sort field changes
onSortFieldChange(): void {
  this.filterValue = '';
  const fieldValues = this.allMovies
    .map(m => (m as any)[this.sortField])
    .filter(v => v !== null && v !== undefined);

  const uniqueValues = Array.from(new Set(fieldValues));

  this.filteredOptions = uniqueValues
    .map(String)
    .sort((a, b) => a.localeCompare(b));

  this.applyFilter();
}
trackByMovie(index: number, movie: Movie): string { return movie.name}

// Apply the actual filtering
applyFilter(): void {
  if (!this.sortField || !this.filterValue) {
    this.movies = [...this.allMovies];
    return;
  }

  const filter = this.filterValue.toLowerCase();
  this.movies = this.allMovies.filter(movie => {
    const value = (movie as any)[this.sortField];
    return value !== null && String(value).toLowerCase() === filter;
  });
}

  
}
