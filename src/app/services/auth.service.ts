import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

// import { JwtHelperService } from '@auth0/angular-jwt';

import { UserService } from './user.service';
// import { ToastComponent } from '../shared/toast/toast.component';
import { User } from '../shared/models/user.model';
import {BehaviorSubject, catchError, Observable, tap, throwError} from 'rxjs';
import {JwtHelperService} from '@auth0/angular-jwt';
import {ErrorService} from './error.service';

@Injectable()
export class AuthService {
  loggedIn = false;
  isAdmin = false;

  currentUser: any = new BehaviorSubject<User>({username: '', email: ''});
  user$ = this.currentUser.asObservable();

  constructor(private userService: UserService,
              private router: Router,
              private jwtHelper: JwtHelperService,
              private errorService: ErrorService
              // public toast: ToastComponent
  ) {
    const token = localStorage.getItem('token');
    if (token) {
      const decodedUser = this.decodeUserFromToken(token);
      this.setCurrentUser(decodedUser);
    }
  }

  login(emailAndPassword: { email: string; password: string }): Observable<any> {
    return this.userService.login(emailAndPassword).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        this.setCurrentUser(res);
        this.loggedIn = true;
        this.router.navigate(['/dashboard']);
      }),
      catchError(error => {
        // Передаем ошибку в сервис
        this.errorService.showError(
          this.getErrorCode(error),
          this.getErrorMessage(error)
        );
        return throwError(() => error);
      })
    );
  }

  private getErrorCode(error: any): string {
    if (error.status === 401) return 'AUTH_401';
    if (error.status === 0) return 'NETWORK_ERROR';
    return 'UNKNOWN_ERROR';
  }

  private getErrorMessage(error: any): string {
    if (error.status === 401) return 'Invalid email or password';
    if (error.status === 0) return 'Network connection failed';
    if (error.status === 422) return 'Shriben bitte deine Email und Password'
    return error.message || 'An unknown error occurred';
  }

  logout(): void {
    localStorage.removeItem('token');
    this.loggedIn = false;
    this.isAdmin = false;
    this.currentUser = new User();
    this.router.navigate(['/']);
  }

  decodeUserFromToken(token: string): any {
    return this.jwtHelper.decodeToken(token).user;
  }

  setCurrentUser(data: any): void {
    this.loggedIn = true;
    console.log(data);
    // this.currentUser._id = decodedUser._id;
    this.currentUser.next({username: data?.user.email});
    console.log(this.currentUser);
    // this.currentUser.role = decodedUser.role;
    // this.isAdmin = decodedUser.role === 'admin';
    // delete decodedUser.role;
  }

}
