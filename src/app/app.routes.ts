import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Books } from './pages/books/books';
import { BookDetails } from './pages/book-details/book-details';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'books',
    component: Books
  },

  {
    path: 'book/:id',
    component: BookDetails
  },

  {
    path: '**',
    redirectTo: ''
  }

];