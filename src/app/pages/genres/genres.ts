import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-genres',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './genres.html',
  styleUrl: './genres.css'
})
export class Genres {

  private router = inject(Router);

  genres = [
    { name: 'Fantasy', icon: '🧙', color: 'primary' },
    { name: 'Romance', icon: '❤️', color: 'danger' },
    { name: 'Mystery', icon: '🕵️', color: 'warning' },
    { name: 'Science Fiction', icon: '🚀', color: 'info' },
    { name: 'Horror', icon: '👻', color: 'dark' },
    { name: 'History', icon: '📜', color: 'secondary' },
    { name: 'Self Help', icon: '💡', color: 'success' },
    { name: 'Biography', icon: '👤', color: 'primary' }
  ];

  openGenre(genre: string) {
    this.router.navigate(['/books'], {
      queryParams: {
        genre: genre
      }
    });
  }

}