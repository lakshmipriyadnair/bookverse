import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private http = inject(HttpClient);

  getBooks(search: string = 'programming'): Observable<any> {
    return this.http.get<any>(
      `https://openlibrary.org/search.json?q=${search}&limit=20`
    );
  }

  getBookDetails(workKey: string): Observable<any> {
    return this.http.get<any>(
      `https://openlibrary.org${workKey}.json`
    );
  }

}