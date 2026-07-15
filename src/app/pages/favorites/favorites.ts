import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FavoriteService } from '../../services/favorite';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class Favorites {

  favorites: any[] = [];

  constructor(private favoriteService: FavoriteService) {
    this.loadFavorites();
  }

  loadFavorites() {
    this.favorites = this.favoriteService.getFavorites();
  }

  remove(key: string) {
    this.favoriteService.removeFavorite(key);
    this.loadFavorites();
  }

}