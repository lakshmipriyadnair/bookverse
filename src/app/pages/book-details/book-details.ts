import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetails implements OnInit {

  constructor(private route: ActivatedRoute) {}

  book: any;

  books = [

    {
      id: 1,
      title: 'Harry Potter and the Philosopher\'s Stone',
      author: 'J. K. Rowling',
      year: 1997,
      image: 'https://covers.openlibrary.org/b/id/7984916-L.jpg',
      description: 'Harry Potter discovers that he is a wizard and begins his magical journey at Hogwarts School of Witchcraft and Wizardry.'
    },

    {
      id: 2,
      title: 'The Hobbit',
      author: 'J. R. R. Tolkien',
      year: 1937,
      image: 'https://covers.openlibrary.org/b/id/6979861-L.jpg',
      description: 'Bilbo Baggins joins a group of dwarves on an unforgettable adventure to reclaim their homeland from the dragon Smaug.'
    },

    {
      id: 3,
      title: 'Atomic Habits',
      author: 'James Clear',
      year: 2018,
      image: 'https://covers.openlibrary.org/b/id/12649743-L.jpg',
      description: 'A practical guide to building good habits, breaking bad habits, and making small changes that lead to remarkable results.'
    },

    {
      id: 4,
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      year: 1988,
      image: 'https://covers.openlibrary.org/b/id/8231856-L.jpg',
      description: 'A young shepherd named Santiago travels in search of treasure and discovers the importance of following his dreams.'
    },

    {
      id: 5,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      year: 1813,
      image: 'https://covers.openlibrary.org/b/id/8091016-L.jpg',
      description: 'A timeless romantic novel that explores love, manners, family, and social expectations in 19th-century England.'
    },

    {
      id: 6,
      title: 'The Da Vinci Code',
      author: 'Dan Brown',
      year: 2003,
      image: 'https://covers.openlibrary.org/b/id/240726-L.jpg',
      description: 'A thrilling mystery that follows symbologist Robert Langdon as he uncovers hidden secrets and ancient conspiracies.'
    }

  ];

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.book = this.books.find(book => book.id === id);

  }

}