import {Component, OnInit} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {AuthService} from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'my-project';
  loggedIn = false;
  name: any;
  constructor(private router: Router, public auth: AuthService) {}



  logout() {
    this.auth.logout();
  }

  ngOnInit() {
    this.auth.user$.subscribe((user: any) => {
      this.name = user.username;
      console.log(localStorage.getItem('token'));
      if(localStorage.getItem('token') !== null) {
        this.loggedIn = true;
      }
      console.log(this.name);
    })
  }
}
