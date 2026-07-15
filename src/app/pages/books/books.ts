import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './books.html',
  styleUrl: './books.css'
})
export class Books {

  books = [

    {
      id: 1,
      title: 'Harry Potter and the Philosopher\'s Stone',
      author: 'J. K. Rowling',
      year: 1997,
      image: 'https://covers.openlibrary.org/b/id/7984916-L.jpg'
    },

    {
      id: 2,
      title: 'The Hobbit',
      author: 'J. R. R. Tolkien',
      year: 1937,
      image: 'https://covers.openlibrary.org/b/id/6979861-L.jpg'
    },

    {
      id: 3,
      title: 'Atomic Habits',
      author: 'James Clear',
      year: 2018,
      image: 'https://covers.openlibrary.org/b/id/12649743-L.jpg'
    },

    {
      id: 4,
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      year: 1988,
      image: 'https://covers.openlibrary.org/b/id/8231856-L.jpg'
    },

    {
      id: 5,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      year: 1813,
      image: 'https://covers.openlibrary.org/b/id/8091016-L.jpg'
    },

    {
      id: 6,
      title: 'The Da Vinci Code',
      author: 'Dan Brown',
      year: 2003,
      image: 'https://covers.openlibrary.org/b/id/240726-L.jpg'
    }

  ];

}