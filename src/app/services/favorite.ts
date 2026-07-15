import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class FavoriteService {

    private storageKey = 'favoriteBooks';

    getFavorites(): any[] {
        return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    }

    addFavorite(book: any): void {

        const favorites = this.getFavorites();

        const exists = favorites.find((b: any) => b.key === book.key);

        if (!exists) {

            favorites.push(book);

            localStorage.setItem(
                this.storageKey,
                JSON.stringify(favorites)
            );

        }

    }

    removeFavorite(key: string): void {

        const favorites = this.getFavorites().filter(
            (b: any) => b.key !== key
        );

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(favorites)
        );

    }

}