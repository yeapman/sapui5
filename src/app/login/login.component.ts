import {Component, OnInit, ViewChild} from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators
} from "@angular/forms";
import {Router} from '@angular/router';
import {AuthService} from '../services/auth.service';
import {ErrorModalComponent} from '../../shared/error-modal/error-modal.component';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  @ViewChild('errorModal') errorModal!: ErrorModalComponent;
  loginForm: UntypedFormGroup;
  email = new UntypedFormControl('', [
    Validators.email,
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(100)
  ]);
  password = new UntypedFormControl('', [
    Validators.required,
    Validators.minLength(6)
  ]);


  constructor(private auth: AuthService,
              private formBuilder: UntypedFormBuilder,
              private router: Router) {
    this.loginForm = this.formBuilder.group({
      email: this.email,
      password: this.password
    });
  }

  ngOnInit(): void {
    if (this.auth.loggedIn) {
      this.router.navigate(['/']);
    }
  }

  login() {
    // if (this.loginForm.invalid) return;

    this.auth.login(this.loginForm.value).subscribe({
      next: data => {
        console.log('Login successful', data);
      },
      error: error => {
        // Ошибка уже обработана в сервисе, можно добавить доп. логику
        console.error('Login failed', error);
      }
    });
  }

  setClassEmail(): object {
    return { 'has-danger': !this.email.pristine && !this.email.valid };
  }

  setClassPassword(): object {
    return { 'has-danger': !this.password.pristine && !this.password.valid };
  }

}
