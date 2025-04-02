import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators
} from '@angular/forms';
import {NgClass} from '@angular/common';
import {UserService} from '../services/user.service';
import {Router} from '@angular/router';
import {ErrorService} from '../services/error.service';

@Component({
  selector: 'app-registration',
  standalone: false,
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss'
})
export class RegistrationComponent {
  registerForm: UntypedFormGroup;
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

  constructor(private formBuilder: UntypedFormBuilder, private userService: UserService,  private router: Router, private errorService: ErrorService) {
    this.registerForm = this.formBuilder.group({
      email: this.email,
      password: this.password
    });
  }

  setClassEmail(): object {
    return { 'has-danger': !this.email.pristine && !this.email.valid };
  }

  setClassPassword(): object {
    return { 'has-danger': !this.password.pristine && !this.password.valid };
  }

  register(): void {
    this.userService.register(this.registerForm.value).subscribe({
      next: () => {
        this.router.navigate(['/login']);
        // this.toast.setMessage('You successfully registered!', 'success');
        // this.router.navigate(['/login']);
      },
      error: (error) => {
        this.errorService.showError(
          'REGISTRATION_ERROR',
          this.getRegistrationErrorMessage(error)
        );
      }
      // error: () => this.toast.setMessage('Email already exists', 'danger')
    });
  }

  private getRegistrationErrorMessage(error: any): string {
    if (error.status === 409) {
      return 'Diese E-Mail ist bereits registriert';
    }
    return 'Registrierung fehlgeschlagen. Bitte versuchen Sie es später erneut';
  }


}
