import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { User } from '../shared/models/user.model';

@Injectable()
export class ProductService {

  constructor(private http: HttpClient) { }

  register(user: User): Observable<User> {
    return this.http.post<User>('http://localhost:3000/api/v1/auth/email/register', user);
  }

  login(credentials: { email: string; password: string }): Observable<{ token: string }> {
    return this.http.post<{ token: string }>('http://localhost:3000/api/v1/auth/email/login', credentials);
  }

  getProducts(): Observable<any> {
    return this.http.get('http://localhost:3000/api/products');
  }


}
