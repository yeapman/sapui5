import { Injectable } from '@angular/core';
import {delay, Observable, of} from 'rxjs';
import {HttpClient} from '@angular/common/http';

export interface Strain {
  id: string;
  name: string;
  description: string;
  rating: number;
  reviewCount: number;
  effects: string[];
}

export interface Review {
  id: string;
  strainId: string;
  author: string;
  date: Date;
  rating: number;
  title: string;
  content: string;
}

@Injectable({ providedIn: 'root' })
export class ReviewService {
  localLink: string = 'http://localhost:3000/api/';


  constructor(private http: HttpClient) { }


  getAllFeedbacks(productId: string): Observable<any> {
    return this.http.get(this.localLink + `products/${productId}/feedback`);
  }

  private mockStrains: Strain[] = [
    {
      id: '1',
      name: 'Example Strain',
      description: 'Premium quality hybrid strain...',
      rating: 4.5,
      reviewCount: 123,
      effects: ['Relaxing', 'Creative', 'Euphoric']
    }
  ];

  private mockReviews: Review[] = Array.from({length: 50}, (_, i) => ({
    id: `R${i + 1}`,
    strainId: '1',
    author: `User ${i + 1}`,
    date: new Date(Date.now() - (i * 86400000)),
    rating: Math.floor(Math.random() * 3) + 3,
    title: `Review ${i + 1}`,
    content: 'Lorem ipsum dolor sit amet...'
  }));

  getStrain(id: string) {
    return of(this.mockStrains.find(s => s.id === id)).pipe(delay(300));
  }

  getReviews(strainId: string, page: number, pageSize: number, sort: string) {
    const filtered = this.mockReviews
      .filter(r => r.strainId === strainId)
      .sort((a, b) => {
        switch(sort) {
          case 'newest': return b.date.getTime() - a.date.getTime();
          case 'highest': return b.rating - a.rating;
          case 'lowest': return a.rating - b.rating;
          default: return 0;
        }
      });

    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);

    return of({
      data,
      total: filtered.length
    }).pipe(delay(500));
  }
}
