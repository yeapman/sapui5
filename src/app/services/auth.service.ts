import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

// import { JwtHelperService } from '@auth0/angular-jwt';

import { UserService } from './user.service';
// import { ToastComponent } from '../shared/toast/toast.component';
import { User } from '../shared/models/user.model';
import {BehaviorSubject} from 'rxjs';
import {JwtHelperService} from '@auth0/angular-jwt';

@Injectable()
export class AuthService {
  loggedIn = false;
  isAdmin = false;

  currentUser: any = new BehaviorSubject<User>({username: '', email: ''});
  user$ = this.currentUser.asObservable();

  constructor(private userService: UserService,
              private router: Router,
              private jwtHelper: JwtHelperService,
              // public toast: ToastComponent
  ) {
    const token = localStorage.getItem('token');
    if (token) {
      const decodedUser = this.decodeUserFromToken(token);
      this.setCurrentUser(decodedUser);
    }
  }

  login(emailAndPassword: { email: string; password: string }): void {
    this.userService.login(emailAndPassword).subscribe({
      next: res => {
        localStorage.setItem('token', res.token);
        // const decodedUser = this.decodeUserFromToken(res.token);
        this.setCurrentUser(res);
        this.loggedIn = true;
        this.router.navigate(['/dashboard']);
      },
      error: () => console.log('login failed'),
        // this.toast.setMessage('Invalid email or password!', 'danger')
    });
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
